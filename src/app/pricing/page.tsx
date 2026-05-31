import Link from 'next/link'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-cream relative">
      <div className="noise" />

      {/* Nav */}
      <nav className="relative z-10 w-[min(1180px,calc(100%-32px))] mx-auto flex items-center justify-between py-5 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple flex items-center justify-center shadow-purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
            </svg>
          </div>
          <span className="text-[22px] font-semibold text-purple-deeper tracking-tight">
            Spend<span className="text-purple">Lens</span>
          </span>
        </Link>
        <Link href="/login" className="px-5 py-2.5 rounded-full bg-purple text-white text-[14px] font-medium hover:bg-purple-dark transition-colors shadow-purple">
          Get Started
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid-dots absolute inset-0 opacity-30" />
        <div className="relative w-[min(1180px,calc(100%-32px))] mx-auto px-6 text-center">
          <span className="text-[12px] font-medium text-purple tracking-[0.18em] uppercase">Pricing</span>
          <h1 className="mt-3 text-[28px] md:text-[56px] font-bold text-purple-deeper tracking-tight leading-[1.05]">
            Simple, <span className="font-display italic text-purple">transparent</span> pricing
          </h1>
          <p className="mt-4 text-[16px] text-purple-light max-w-[540px] mx-auto leading-[1.55]">
            Start free. Upgrade when you need more projects, keys, or advanced controls.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="relative z-10 pb-16 md:pb-24">
        <div className="w-[min(1180px,calc(100%-32px))] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[960px] mx-auto">
            {[
              {
                name: 'Free',
                price: '$0',
                period: '/mo',
                desc: 'For solo devs getting started',
                features: [
                  '1 project',
                  '3 virtual API keys',
                  'Budget caps per key',
                  'Basic loop detection (5 req/10s)',
                  'Email alerts (50%, 80%, 100%)',
                  '7-day log retention',
                ],
                cta: 'Start Free',
                ctaStyle: 'bg-white border border-[#e4dcff] text-purple-soft hover:bg-lavender',
              },
              {
                name: 'Pro',
                price: '$29',
                period: '/mo',
                desc: 'For teams shipping AI features',
                features: [
                  '10 projects',
                  '50 virtual API keys',
                  'Budget caps + custom thresholds',
                  'Advanced loop detection (configurable)',
                  'Slack + email + webhook alerts',
                  '90-day log retention',
                  'Model routing rules',
                  'Priority support',
                ],
                cta: 'Start Pro Trial',
                ctaStyle: 'bg-white text-purple-deeper hover:bg-cream',
                popular: true,
              },
              {
                name: 'Team',
                price: '$99',
                period: '/mo',
                desc: 'For orgs with serious AI spend',
                features: [
                  'Unlimited projects',
                  'Unlimited API keys',
                  'Custom budget thresholds',
                  'Custom loop detection rules',
                  'SSO / SAML',
                  'Unlimited log retention',
                  'Smart model routing',
                  'Team management & roles',
                  'Custom SLA',
                  'Dedicated support',
                ],
                cta: 'Contact Sales',
                ctaStyle: 'bg-white border border-[#e4dcff] text-purple-soft hover:bg-lavender',
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[28px] p-7 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-purple-deeper to-purple-mid text-white shadow-[0_22px_44px_-18px_rgba(40,20,80,0.55)] md:-mt-4 md:pb-11'
                    : 'glass border border-[#e8e2f8]'
                }`}
              >
                {plan.popular && (
                  <span className="inline-flex px-3 py-1 rounded-full bg-white/15 text-[11px] font-semibold uppercase tracking-wider mb-3">
                    ✨ Most Popular
                  </span>
                )}
                <h3 className={`text-[20px] font-bold ${plan.popular ? 'text-white' : 'text-purple-deeper'}`}>{plan.name}</h3>
                <p className={`mt-1 text-[13px] ${plan.popular ? 'text-white/60' : 'text-purple-light'}`}>{plan.desc}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className={`text-[36px] font-bold leading-none ${plan.popular ? 'text-white' : 'text-purple-deeper'}`}>{plan.price}</span>
                  <span className={`text-[14px] ${plan.popular ? 'text-white/60' : 'text-purple-light'}`}>{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-[13px] ${plan.popular ? 'text-white/80' : 'text-purple-soft'}`}>
                      <span className={`mt-0.5 ${plan.popular ? 'text-pink' : 'text-purple'}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`block w-full mt-7 py-3 rounded-full text-[14px] font-semibold text-center transition-all active:scale-[0.98] ${plan.ctaStyle} ${
                    plan.popular ? 'shadow-[0_4px_16px_rgba(255,255,255,0.2)]' : ''
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 pb-16 md:pb-24 bg-cream-2/60">
        <div className="noise" />
        <div className="relative w-[min(760px,calc(100%-32px))] mx-auto px-6">
          <h2 className="text-[24px] md:text-[36px] font-bold text-purple-deeper tracking-tight text-center mb-10">
            Frequently asked <span className="font-display italic text-purple">questions</span>
          </h2>
          <div className="space-y-4">
            {[
              { q: 'Does SpendLens add latency to my API calls?', a: 'Typically <50ms overhead. We run on edge infrastructure closest to OpenAI/Anthropic endpoints.' },
              { q: 'Can I use SpendLens with any OpenAI-compatible SDK?', a: 'Yes. Just swap the baseURL. We\'re fully compatible with the OpenAI, Anthropic, and AWS Bedrock SDKs.' },
              { q: 'What happens when a key hits its budget cap?', a: 'The request gets a clean 429 response with a helpful error message. No surprise charges appear on your bill.' },
              { q: 'How does loop detection work?', a: 'We track request patterns per key. If we see N identical requests within a configurable window (default: 5 in 10s), we auto-disable the key and alert you.' },
              { q: 'Is my real API key safe?', a: 'Keys are encrypted with AES-256 and never stored in plaintext. Virtual keys are the only thing in your code.' },
            ].map((faq) => (
              <div key={faq.q} className="glass rounded-[20px] p-5 border border-[#e8e2f8]">
                <h3 className="text-[15px] font-semibold text-purple-deeper">{faq.q}</h3>
                <p className="mt-2 text-[14px] text-purple-light leading-[1.55]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-16 md:py-24">
        <div className="w-[min(900px,calc(100%-32px))] mx-auto px-6 text-center">
          <div className="anim-border p-8 md:p-16 rounded-[28px] md:rounded-[40px]">
            <div className="noise" />
            <div className="relative">
              <h2 className="text-[24px] md:text-[36px] font-bold text-purple-deeper tracking-tight leading-[1.1]">
                Stop guessing your AI bill.<br />
                <span className="font-display italic text-purple">Start controlling it.</span>
              </h2>
              <p className="mt-4 text-[15px] text-purple-light max-w-[480px] mx-auto">
                Free tier includes 1 project, 3 keys, loop detection, and budget caps. No credit card required.
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 rounded-full bg-purple text-white text-[15px] font-semibold hover:bg-purple-dark transition-all shadow-purple-lg active:scale-[0.98]"
              >
                Get Started Free
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#f0e9df] py-8">
        <div className="w-[min(1180px,calc(100%-32px))] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-purple flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
            </div>
            <span className="text-[14px] font-semibold text-purple-deeper">SpendLens</span>
          </div>
          <p className="text-[12px] text-purple-light/60">© 2026 SpendLens. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
