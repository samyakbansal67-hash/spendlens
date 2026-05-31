import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// LemonSqueezy webhook handler
export async function POST(request: Request) {
  const body = await request.json()
  const eventName = body.meta?.event_name

  const supabase = await createClient()
  const orgId = body.meta?.custom_data?.org_id
  const userId = body.meta?.custom_data?.user_id

  if (!orgId) {
    return NextResponse.json({ error: 'Missing org_id' }, { status: 400 })
  }

  if (eventName === 'subscription_created' || eventName === 'subscription_updated') {
    const plan = body.data?.attributes?.variant_name?.toLowerCase()?.includes('team') ? 'team' : 'pro'
    
    await supabase
      .from('subscriptions')
      .upsert({
        org_id: orgId,
        provider: 'lemonsqueezy',
        provider_customer_id: body.data?.attributes?.customer_id?.toString(),
        provider_subscription_id: body.data?.attributes?.id?.toString(),
        plan,
        status: body.data?.attributes?.status === 'active' ? 'active' : 'inactive',
        current_period_start: body.data?.attributes?.created_at,
        current_period_end: body.data?.attributes?.renews_at,
      }, { onConflict: 'org_id,provider' })

    // Update org plan
    await supabase
      .from('profiles')
      .update({ plan })
      .eq('id', userId)

  } else if (eventName === 'subscription_cancelled') {
    await supabase
      .from('subscriptions')
      .update({ status: 'canceled' })
      .eq('org_id', orgId)
      .eq('provider', 'lemonsqueezy')

    await supabase
      .from('profiles')
      .update({ plan: 'free' })
      .eq('id', userId)
  }

  return NextResponse.json({ ok: true })
}
