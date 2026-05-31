export default function BillingPage() {
  return (
    <div className="max-w-[1100px]">
      <div className="mb-8">
        <h1 className="text-[24px] font-bold text-purple-deeper tracking-tight">Billing & Plan</h1>
        <p className="mt-1 text-[14px] text-purple-light">Manage your subscription, usage, and payment method.</p>
      </div>

      {/* Current plan */}
      <div className="shine glass rounded-[24px] p-7 mb-6 border border-[#e4dcff]">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-3 py-1 rounded-full bg-lavender text-purple text-[12px] font-semibold uppercase tracking-wider">Free Plan</span>
            </div>
            <h2 className="text-[20px] font-bold text-purple-deeper">You&apos;re on the free tier</h2>
            <p className="mt-1 text-[14px] text-purple-light">1 project, 3 keys, basic loop detection, email alerts.</p>
          </div>
          <button className="px-6 py-3 rounded-full bg-purple text-white text-[14px] font-semibold hover:bg-purple-dark transition-all shadow-purple active:scale-[0.98]">
            Upgrade to Pro →
          </button>
        </div>

        {/* Usage meters */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { label: 'Projects', used: 1, max: 1 },
            { label: 'API Keys', used: 3, max: 3 },
            { label: 'Monthly Spend', used: 342, max: 500 },
          ].map((u) => {
            const pct = Math.round((u.used / u.max) * 100)
            return (
              <div key={u.label} className="p-4 rounded-xl bg-white/60 border border-[#e8e2f8]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] text-purple-light font-medium">{u.label}</span>
                  <span className="text-[13px] font-semibold text-purple-soft">{u.used}/{u.max}</span>
                </div>
                <div className="h-2 rounded-full bg-lavender overflow-hidden">
                  <div
                    className={`h-full rounded-full ${pct > 80 ? 'bg-rose-400' : 'bg-gradient-to-r from-purple to-[#a17af0]'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Plans comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {[
          { name: 'Free', price: '$0', period: '/mo', features: ['1 project', '3 API keys', 'Basic loop detection', 'Email alerts'], current: true },
          { name: 'Pro', price: '$29', period: '/mo', features: ['10 projects', '50 API keys', 'Advanced loop detection', 'Slack + email alerts', 'Priority support'], popular: true },
          { name: 'Team', price: '$99', period: '/mo', features: ['Unlimited projects', 'Unlimited keys', 'Custom thresholds', 'SSO / SAML', 'Dedicated support', 'Custom SLA'] },
        ].map((plan) => (
          <div
            key={plan.name}
            className={`rounded-[24px] p-6 ${
              plan.popular
                ? 'bg-gradient-to-br from-purple-deeper to-purple-mid text-white shadow-[0_22px_44px_-18px_rgba(40,20,80,0.55)]'
                : plan.current
                ? 'glass border-2 border-purple'
                : 'glass border border-[#e8e2f8]'
            }`}
          >
            {plan.popular && (
              <span className="inline-flex px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold uppercase tracking-wider mb-3">
                Most Popular
              </span>
            )}
            <h3 className={`text-[18px] font-bold ${plan.popular ? 'text-white' : 'text-purple-deeper'}`}>{plan.name}</h3>
            <div className="mt-2 flex items-baseline gap-1">
              <span className={`text-[32px] font-bold ${plan.popular ? 'text-white' : 'text-purple-deeper'}`}>{plan.price}</span>
              <span className={`text-[14px] ${plan.popular ? 'text-white/60' : 'text-purple-light'}`}>{plan.period}</span>
            </div>
            <ul className="mt-5 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-center gap-2 text-[13px] ${plan.popular ? 'text-white/80' : 'text-purple-soft'}`}>
                  <span className={plan.popular ? 'text-pink' : 'text-purple'}>✓</span> {f}
                </li>
              ))}
            </ul>
            <button
              className={`w-full mt-6 py-2.5 rounded-full text-[14px] font-semibold transition-all active:scale-[0.98] ${
                plan.popular
                  ? 'bg-white text-purple-deeper hover:bg-cream'
                  : plan.current
                  ? 'bg-lavender text-purple cursor-default'
                  : 'bg-purple text-white hover:bg-purple-dark shadow-purple'
              }`}
            >
              {plan.current ? 'Current Plan' : 'Upgrade'}
            </button>
          </div>
        ))}
      </div>

      {/* Payment method */}
      <div className="glass rounded-[24px] p-6 border border-[#e8e2f8]">
        <h3 className="text-[16px] font-semibold text-purple-deeper mb-4">Payment Method</h3>
        <div className="flex items-center gap-4 p-4 rounded-xl bg-lavender/30 border border-dashed border-[#e4dcff]">
          <div className="w-12 h-8 rounded-md bg-purple-deeper/10 flex items-center justify-center text-[20px]">💳</div>
          <div>
            <p className="text-[14px] text-purple-light font-medium">No payment method on file</p>
            <p className="text-[12px] text-purple-light/60">Add a card to upgrade to Pro or Team</p>
          </div>
          <button className="ml-auto px-4 py-2 rounded-full border border-[#e4dcff] text-purple text-[13px] font-medium hover:bg-lavender transition-colors">
            + Add Card
          </button>
        </div>
      </div>
    </div>
  )
}
