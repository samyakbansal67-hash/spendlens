import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/mo',
      desc: 'For solo developers getting started',
      features: [
        '1 project',
        '3 virtual API keys',
        'Per-key budget caps',
        'Agent loop detection',
        'Real-time cost tracking',
        '7-day log retention',
      ],
      cta: 'Get Started',
      ctaHref: '/signup',
      highlight: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/mo',
      desc: 'For developers shipping AI features',
      features: [
        '10 projects',
        'Unlimited virtual keys',
        'Smart model routing',
        'Email budget alerts',
        '30-day log retention',
        'Export to CSV',
        'Priority support',
      ],
      cta: 'Start Pro Trial',
      ctaHref: '/signup?plan=pro',
      highlight: true,
    },
    {
      name: 'Team',
      price: '$99',
      period: '/mo',
      desc: 'For teams building AI products',
      features: [
        'Unlimited projects',
        'Unlimited virtual keys',
        'Team management & roles',
        'Slack/Discord alerts',
        '90-day log retention',
        'Custom pricing rules',
        'API access',
        'Dedicated support',
      ],
      cta: 'Contact Us',
      ctaHref: '/signup?plan=team',
      highlight: false,
    },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white">Simple, transparent pricing</h1>
          <p className="text-gray-400 mt-3 text-lg">Start free. Upgrade when you need more power.</p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-8 rounded-xl border transition-colors ${
                plan.highlight
                  ? 'bg-[#6366f1]/5 border-[#6366f1]/30'
                  : 'bg-[#12121a] border-[#1e1e28]'
              }`}
            >
              {plan.highlight && (
                <span className="inline-block px-3 py-1 bg-[#6366f1] text-white text-xs rounded-full font-medium mb-4">
                  Most Popular
                </span>
              )}
              <h2 className="text-xl font-bold text-white">{plan.name}</h2>
              <p className="text-sm text-gray-500 mt-1">{plan.desc}</p>
              <p className="mt-4">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.ctaHref}
                className={`flex items-center justify-center gap-2 mt-8 py-3 rounded-lg text-sm font-medium transition-colors ${
                  plan.highlight
                    ? 'bg-[#6366f1] text-white hover:bg-[#5558e6]'
                    : 'bg-[#16161a] border border-[#2a2a35] text-white hover:border-[#3a3a45]'
                }`}
              >
                {plan.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
          <div className="space-y-4">
            {[
              { q: 'Do I need to change my code?', a: 'No. Just swap the base URL in your OpenAI/Anthropic SDK from api.openai.com to your SpendLens proxy URL. Same request format, same response.' },
              { q: 'Is my real API key safe?', a: 'Yes. Your real key is AES-256 encrypted and stored in Supabase with RLS. Only the server-side proxy decrypts it to forward requests.' },
              { q: 'What happens when I hit my budget?', a: 'The proxy returns a 429 error with a clear message. Your app can handle it like any rate limit. No charges go through.' },
              { q: 'How does loop detection work?', a: 'If 5 identical requests (same key, model, prompt hash) hit within 10 seconds, we kill the request and disable the key. Re-enable it in the dashboard.' },
              { q: 'Can I cancel anytime?', a: 'Yes. No contracts, no commitments. Cancel from the billing page and your plan reverts to Free at the end of the period.' },
            ].map((faq) => (
              <div key={faq.q} className="p-5 rounded-xl bg-[#12121a] border border-[#1e1e28]">
                <h3 className="text-white font-medium">{faq.q}</h3>
                <p className="text-sm text-gray-400 mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
