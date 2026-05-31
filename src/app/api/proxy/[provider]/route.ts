import { createClient } from '@/lib/supabase/server'
import { decrypt, hashKey } from '@/lib/encryption'
import { NextRequest, NextResponse } from 'next/server'

// Provider endpoint mapping
const PROVIDER_ENDPOINTS: Record<string, string> = {
  openai: 'https://api.openai.com',
  anthropic: 'https://api.anthropic.com',
}

// Pricing cache (per 1M tokens)
const MODEL_PRICING: Record<string, { input: number; output: number }> = {
  'gpt-4o': { input: 2.50, output: 10.00 },
  'gpt-4o-mini': { input: 0.15, output: 0.60 },
  'gpt-4-turbo': { input: 10.00, output: 30.00 },
  'gpt-3.5-turbo': { input: 0.50, output: 1.50 },
  'o1-preview': { input: 15.00, output: 60.00 },
  'o1-mini': { input: 3.00, output: 12.00 },
  'claude-3-5-sonnet-20241022': { input: 3.00, output: 15.00 },
  'claude-3-haiku-20240307': { input: 0.25, output: 1.25 },
  'claude-3-opus-20240229': { input: 15.00, output: 75.00 },
  'text-embedding-3-small': { input: 0.02, output: 0.00 },
  'text-embedding-3-large': { input: 0.13, output: 0.00 },
}

function calculateCost(model: string, promptTokens: number, completionTokens: number): number {
  const pricing = MODEL_PRICING[model]
  if (!pricing) return 0
  const inputCost = (promptTokens / 1_000_000) * pricing.input
  const outputCost = (completionTokens / 1_000_000) * pricing.output
  return inputCost + outputCost
}

// Loop detection: track rapid repeated requests
const loopTracker = new Map<string, { count: number; firstSeen: number }>()
const LOOP_THRESHOLD = 5 // 5 identical requests in 10 seconds = loop
const LOOP_WINDOW = 10_000 // 10 seconds

function detectLoop(keyId: string, model: string, promptHash: string): boolean {
  const key = `${keyId}:${model}:${promptHash}`
  const now = Date.now()
  const entry = loopTracker.get(key)

  if (!entry || now - entry.firstSeen > LOOP_WINDOW) {
    loopTracker.set(key, { count: 1, firstSeen: now })
    return false
  }

  entry.count++
  if (entry.count >= LOOP_THRESHOLD) {
    loopTracker.delete(key)
    return true
  }

  return false
}

// Simple prompt hash for loop detection
async function hashPrompt(prompt: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(prompt.slice(0, 500)) // First 500 chars is enough
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuffer)).slice(0, 8).join('')
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider } = await params
  const startTime = Date.now()

  if (!['openai', 'anthropic'].includes(provider)) {
    return NextResponse.json({ error: 'Unsupported provider' }, { status: 400 })
  }

  // Extract virtual key from Authorization header
  const authHeader = request.headers.get('authorization')
  if (!authHeader?.startsWith('Bearer sl_')) {
    return NextResponse.json({ error: 'Invalid API key format. Use your SpendLens virtual key.' }, { status: 401 })
  }

  const virtualKey = authHeader.replace('Bearer ', '')
  const keyHash = hashKey(virtualKey)

  // Look up the virtual key
  const supabase = await createClient()
  const { data: apiKey } = await supabase
    .from('api_keys')
    .select('*, projects(*)')
    .eq('key_hash', keyHash)
    .single()

  if (!apiKey || !apiKey.is_active) {
    return NextResponse.json({ error: 'API key not found or disabled' }, { status: 401 })
  }

  // Get request body
  const body = await request.json()
  const model = body.model || 'unknown'
  const prompt = JSON.stringify(body.messages || body.input || '')
  const promptHash = await hashPrompt(prompt)

  // Check daily budget
  if (apiKey.budget_daily) {
    const today = new Date().toISOString().split('T')[0]
    const { data: todayLogs } = await supabase
      .from('request_logs')
      .select('cost_usd')
      .eq('api_key_id', apiKey.id)
      .gte('created_at', today)

    const todaySpend = todayLogs?.reduce((sum, l) => sum + Number(l.cost_usd), 0) || 0
    if (todaySpend >= apiKey.budget_daily) {
      // Log budget exceeded
      await supabase.from('request_logs').insert({
        api_key_id: apiKey.id,
        project_id: apiKey.project_id,
        model,
        endpoint: `/${provider}/v1/chat/completions`,
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0,
        cost_usd: 0,
        status: 'budget_exceeded',
        created_at: new Date().toISOString(),
      })

      await supabase.from('alerts').insert({
        project_id: apiKey.project_id,
        api_key_id: apiKey.id,
        type: 'budget_100',
        message: `Daily budget of $${apiKey.budget_daily} exceeded for key "${apiKey.name}"`,
      })

      return NextResponse.json({
        error: {
          message: `Daily budget of $${apiKey.budget_daily} exceeded. Current spend: $${todaySpend.toFixed(4)}`,
          type: 'budget_exceeded',
        }
      }, { status: 429 })
    }
  }

  // Check monthly budget
  if (apiKey.budget_monthly) {
    const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()
    const { data: monthLogs } = await supabase
      .from('request_logs')
      .select('cost_usd')
      .eq('api_key_id', apiKey.id)
      .gte('created_at', monthStart)

    const monthSpend = monthLogs?.reduce((sum, l) => sum + Number(l.cost_usd), 0) || 0
    if (monthSpend >= apiKey.budget_monthly) {
      await supabase.from('request_logs').insert({
        api_key_id: apiKey.id,
        project_id: apiKey.project_id,
        model,
        endpoint: `/${provider}/v1/chat/completions`,
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0,
        cost_usd: 0,
        status: 'budget_exceeded',
        created_at: new Date().toISOString(),
      })

      return NextResponse.json({
        error: {
          message: `Monthly budget of $${apiKey.budget_monthly} exceeded. Current spend: $${monthSpend.toFixed(4)}`,
          type: 'budget_exceeded',
        }
      }, { status: 429 })
    }
  }

  // Loop detection
  if (apiKey.projects?.auto_kill_loops) {
    const isLoop = detectLoop(apiKey.id, model, promptHash)
    if (isLoop) {
      await supabase.from('request_logs').insert({
        api_key_id: apiKey.id,
        project_id: apiKey.project_id,
        model,
        endpoint: `/${provider}/v1/chat/completions`,
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0,
        cost_usd: 0,
        status: 'loop_killed',
        is_loop: true,
        created_at: new Date().toISOString(),
      })

      await supabase.from('alerts').insert({
        project_id: apiKey.project_id,
        api_key_id: apiKey.id,
        type: 'loop_detected',
        message: `Agent loop detected on key "${apiKey.name}" using ${model}. Request killed.`,
      })

      // Disable the key to prevent further loops
      await supabase
        .from('api_keys')
        .update({ is_active: false })
        .eq('id', apiKey.id)

      return NextResponse.json({
        error: {
          message: 'Agent loop detected. Your API key has been disabled to prevent further charges. Re-enable it in the dashboard after fixing your agent.',
          type: 'loop_detected',
        }
      }, { status: 429 })
    }
  }

  // Decrypt real API key
  const realKey = decrypt(apiKey.real_key_encrypted)
  const baseUrl = PROVIDER_ENDPOINTS[provider]

  // Forward the request to the real provider
  let upstreamUrl: string
  let upstreamHeaders: Record<string, string>

  if (provider === 'openai') {
    // Detect endpoint type
    const isEmbedding = model.includes('embedding')
    const isChat = !isEmbedding
    upstreamUrl = isChat
      ? `${baseUrl}/v1/chat/completions`
      : `${baseUrl}/v1/embeddings`
    upstreamHeaders = {
      'Authorization': `Bearer ${realKey}`,
      'Content-Type': 'application/json',
    }
  } else {
    // Anthropic
    upstreamUrl = `${baseUrl}/v1/messages`
    upstreamHeaders = {
      'x-api-key': realKey,
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json',
    }
  }

  // Make the upstream request
  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      method: 'POST',
      headers: upstreamHeaders,
      body: JSON.stringify(body),
    })

    const responseData = await upstreamResponse.json()
    const latency = Date.now() - startTime

    // Extract token usage
    let promptTokens = 0
    let completionTokens = 0

    if (provider === 'openai') {
      promptTokens = responseData.usage?.prompt_tokens || 0
      completionTokens = responseData.usage?.completion_tokens || 0
    } else {
      promptTokens = responseData.usage?.input_tokens || 0
      completionTokens = responseData.usage?.output_tokens || 0
    }

    const totalTokens = promptTokens + completionTokens
    const cost = calculateCost(model, promptTokens, completionTokens)

    // Log the request
    const status = upstreamResponse.ok ? 'success' : 'error'
    await supabase.from('request_logs').insert({
      api_key_id: apiKey.id,
      project_id: apiKey.project_id,
      model,
      endpoint: upstreamUrl.replace(baseUrl, ''),
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: totalTokens,
      cost_usd: cost,
      latency_ms: latency,
      status,
      created_at: new Date().toISOString(),
    })

    // Update key totals
    await supabase
      .from('api_keys')
      .update({
        total_spend: apiKey.total_spend + cost,
        total_requests: apiKey.total_requests + 1,
      })
      .eq('id', apiKey.id)

    // Budget alerts at 50% and 80%
    if (apiKey.budget_daily) {
      const today = new Date().toISOString().split('T')[0]
      const { data: todayLogs } = await supabase
        .from('request_logs')
        .select('cost_usd')
        .eq('api_key_id', apiKey.id)
        .gte('created_at', today)

      const todaySpend = todayLogs?.reduce((sum, l) => sum + Number(l.cost_usd), 0) || 0
      const pct = (todaySpend / apiKey.budget_daily) * 100

      if (pct >= 80 && pct < 100) {
        await supabase.from('alerts').insert({
          project_id: apiKey.project_id,
          api_key_id: apiKey.id,
          type: 'budget_80',
          message: `Daily spend at ${pct.toFixed(0)}% ($${todaySpend.toFixed(2)} / $${apiKey.budget_daily}) for key "${apiKey.name}"`,
        })
      } else if (pct >= 50 && pct < 80) {
        await supabase.from('alerts').insert({
          project_id: apiKey.project_id,
          api_key_id: apiKey.id,
          type: 'budget_50',
          message: `Daily spend at ${pct.toFixed(0)}% ($${todaySpend.toFixed(2)} / $${apiKey.budget_daily}) for key "${apiKey.name}"`,
        })
      }
    }

    // Return the upstream response (with original status code)
    return NextResponse.json(responseData, { status: upstreamResponse.status })

  } catch (error) {
    const latency = Date.now() - startTime

    await supabase.from('request_logs').insert({
      api_key_id: apiKey.id,
      project_id: apiKey.project_id,
      model,
      endpoint: upstreamUrl.replace(baseUrl, ''),
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0,
      cost_usd: 0,
      latency_ms: latency,
      status: 'error',
      created_at: new Date().toISOString(),
    })

    return NextResponse.json({
      error: { message: 'Upstream provider request failed', type: 'upstream_error' }
    }, { status: 502 })
  }
}
