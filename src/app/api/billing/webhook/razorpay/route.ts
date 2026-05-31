import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// Razorpay webhook handler
export async function POST(request: Request) {
  const body = await request.json()
  const event = body.event

  const supabase = await createClient()
  const orgId = body.payload?.payment?.entity?.notes?.org_id

  if (!orgId) {
    return NextResponse.json({ error: 'Missing org_id' }, { status: 400 })
  }

  if (event === 'subscription.activated' || event === 'subscription.charged') {
    const plan = body.payload?.subscription?.entity?.notes?.plan || 'pro'
    
    await supabase
      .from('subscriptions')
      .upsert({
        org_id: orgId,
        provider: 'razorpay',
        provider_customer_id: body.payload?.subscription?.entity?.customer_id,
        provider_subscription_id: body.payload?.subscription?.entity?.id,
        plan,
        status: 'active',
        current_period_start: new Date(body.payload?.subscription?.entity?.start_at * 1000).toISOString(),
        current_period_end: new Date(body.payload?.subscription?.entity?.end_at * 1000).toISOString(),
      }, { onConflict: 'org_id,provider' })

    const userId = body.payload?.payment?.entity?.notes?.user_id
    if (userId) {
      await supabase
        .from('profiles')
        .update({ plan })
        .eq('id', userId)
    }
  } else if (event === 'subscription.cancelled') {
    await supabase
      .from('subscriptions')
      .update({ status: 'canceled' })
      .eq('org_id', orgId)
      .eq('provider', 'razorpay')

    const userId = body.payload?.payment?.entity?.notes?.user_id
    if (userId) {
      await supabase
        .from('profiles')
        .update({ plan: 'free' })
        .eq('id', userId)
    }
  }

  return NextResponse.json({ ok: true })
}
