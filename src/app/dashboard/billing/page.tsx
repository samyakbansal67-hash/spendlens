import { createClient } from '@/lib/supabase/server'
import { CreditCard, Check } from 'lucide-react'
import Link from 'next/link'

export default async function BillingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: memberships } = await supabase
    .from('org_members')
    .select('org_id')
    .eq('user_id', user.id)
    .limit(1)

  const orgId = memberships?.[0]?.org_id

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('org_id', orgId)
    .eq('status', 'active')
    .single()

  const plan = subscription?.plan || 'free'

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/mo',
      current: plan === 'free',
      features: ['1 project', '3 virtual keys', 'Loop detection', 'Budget caps', '7-day log retention'],
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/mo',
      current: plan === 'pro',
      popular: true,
      features: ['10 projects', 'Unlimited keys', 'Smart model routing', 'Email alerts', '30-day log retention', 'Priority support'],
      checkoutId: process.env.LEMONSQUEEZY_PRO_VARIANT_ID,
    },
    {
      name: 'Team',
      price: '$99',
      period: '/mo',
      current: plan === 'team',
      features: ['Unlimited projects', 'Team management', 'Slack alerts', '90-day log retention', 'Custom pricing rules', 'Dedicated support'],
      checkoutId: process.env.LEMONSQUEEZY_TEAM_VARIANT_ID,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your subscription and payment method</p>
      </div>

      {/* Current Plan */}
      <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#6366f1]" />
              Current Plan: <span className="text-[#6366f1] capitalize">{plan}</span>
            </h2>
            {subscription?.current_period_end && (
              <p className="text-sm text-gray-500 mt-1">
                Renews {new Date(subscription.current_period_end).toLocaleDateString()}
              </p>
            )}
          </div>
          {plan !== 'free' && (
            <form action="/api/billing/portal" method="post">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#16161a] border border-[#2a2a35] text-gray-300 text-sm hover:border-[#3a3a45] transition-colors"
              >
                Manage Subscription
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`p-6 rounded-xl bg-[#12121a] border transition-colors ${
              p.current ? 'border-[#6366f1]' : p.popular ? 'border-[#6366f1]/30' : 'border-[#1e1e28]'
            }`}
          >
            {p.popular && (
              <span className="inline-block px-2 py-0.5 bg-[#6366f1] text-white text-xs rounded font-medium mb-3">
                POPULAR
              </span>
            )}
            <h3 className="text-white font-semibold">{p.name}</h3>
            <p className="text-3xl font-bold text-white mt-2">
              {p.price}<span className="text-base text-gray-500">{p.period}</span>
            </p>
            <ul className="mt-4 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            {p.current ? (
              <div className="mt-6 py-2.5 rounded-lg bg-[#6366f1]/10 border border-[#6366f1]/20 text-[#6366f1] text-sm font-medium text-center">
                Current Plan
              </div>
            ) : p.name !== 'Free' ? (
              <Link
                href={`/api/billing/checkout?plan=${p.name.toLowerCase()}`}
                className="block mt-6 py-2.5 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#5558e6] transition-colors text-center"
              >
                Upgrade to {p.name}
              </Link>
            ) : (
              <div className="mt-6 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-gray-500 text-sm font-medium text-center">
                Default
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Payment Methods Note */}
      <div className="p-4 rounded-lg bg-[#6366f1]/5 border border-[#6366f1]/10">
        <p className="text-sm text-gray-400">
          <strong className="text-[#6366f1]">Payments:</strong> International customers pay via LemonSqueezy (cards, PayPal). 
          Indian customers can also pay via Razorpay (UPI, cards, net banking). All payments are secure and encrypted.
        </p>
      </div>
    </div>
  )
}
