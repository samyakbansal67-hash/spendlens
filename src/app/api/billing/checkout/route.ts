import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/login`)
  }

  const plan = request.nextUrl.searchParams.get('plan') || 'pro'
  
  // Get user's org
  const { data: memberships } = await supabase
    .from('org_members')
    .select('org_id')
    .eq('user_id', user.id)
    .limit(1)

  const orgId = memberships?.[0]?.org_id
  if (!orgId) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing?error=no_org`)
  }

  // LemonSqueezy checkout URL
  const variantIds: Record<string, string> = {
    pro: process.env.LEMONSQUEEZY_PRO_VARIANT_ID || '',
    team: process.env.LEMONSQUEEZY_TEAM_VARIANT_ID || '',
  }

  const variantId = variantIds[plan]
  if (!variantId) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing?error=invalid_plan`)
  }

  const checkoutUrl = `https://spendlens.lemonsqueezy.com/checkout/buy/${variantId}?checkout_data[custom][org_id]=${orgId}&checkout_data[custom][user_id]=${user.id}&checkout_data[email]=${user.email}`

  return NextResponse.redirect(checkoutUrl)
}
