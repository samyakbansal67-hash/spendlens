import Link from 'next/link'
import { Shield, DollarSign, Zap, Eye, ArrowRight, Check } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Nav */}
      <nav className="fixed top-0 w-full border-b border-[#1e1e28] bg-[#0a0a0f]/80 backdrop-blur-md z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-white tracking-tight">
            Spend<span className="text-[#6366f1]">Lens</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link>
            <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Sign in</Link>
            <Link
              href="/signup"
              className="px-4 py-2 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#5558e6] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6366f1]/10 border border-[#6366f1]/20 text-[#6366f1] text-sm mb-8">
            <Shield className="w-3.5 h-3.5" />
            Never get surprise AI bills again
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
            AI cost control<br />
            that actually <span className="text-[#6366f1]">works</span>
          </h1>
          <p className="text-xl text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            Drop-in proxy between your app and OpenAI/Anthropic. Set per-key budgets, 
            kill agent loops automatically, and see exactly where your money goes.
          </p>
          <div className="flex items-center justify-center gap-4 mt-10">
            <Link
              href="/signup"
              className="px-8 py-3.5 rounded-lg bg-[#6366f1] text-white font-medium hover:bg-[#5558e6] transition-colors flex items-center gap-2"
            >
              Start Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#how"
              className="px-8 py-3.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-gray-300 font-medium hover:border-[#3a3a45] transition-colors"
            >
              See How
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#12121a] border border-[#1e1e28] text-center">
              <p className="text-3xl font-bold text-white">$38k</p>
              <p className="text-sm text-gray-500 mt-1">AWS bill from a caching miss</p>
            </div>
            <div className="p-4 rounded-xl bg-[#12121a] border border-[#1e1e28] text-center">
              <p className="text-3xl font-bold text-white">$200</p>
              <p className="text-sm text-gray-500 mt-1">Lost in an agent loop overnight</p>
            </div>
            <div className="p-4 rounded-xl bg-[#12121a] border border-[#1e1e28] text-center">
              <p className="text-3xl font-bold text-white">92%</p>
              <p className="text-sm text-gray-500 mt-1">Of teams overspend on AI APIs</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-20 px-6 border-t border-[#1e1e28]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/20 flex items-center justify-center mx-auto mb-4">
                <Key className="w-5 h-5 text-[#6366f1]" />
              </div>
              <h3 className="text-white font-semibold mb-2">1. Create virtual keys</h3>
              <p className="text-sm text-gray-400">Add your real API key, set a daily/monthly budget. Get a virtual key back.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center mx-auto mb-4">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">2. Route through SpendLens</h3>
              <p className="text-sm text-gray-400">Just swap the base URL. Every request gets budget-checked, logged, and cost-calculated.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">3. Never overspend</h3>
              <p className="text-sm text-gray-400">Budget caps block overages. Loop detection kills runaway agents. You stay in control.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 border-t border-[#1e1e28]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Built for developers who use AI</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: DollarSign,
                title: 'Per-key budget caps',
                desc: 'Set daily and monthly spend limits on each virtual key. Budget exceeded? Request blocked with a clear error.',
              },
              {
                icon: Zap,
                title: 'Agent loop detection',
                desc: '5 identical requests in 10 seconds = loop. Auto-kill + disable the key. Re-enable when you\'re ready.',
              },
              {
                icon: Eye,
                title: 'Real-time cost tracking',
                desc: 'See per-request costs, token usage, and latency. Know exactly what each model costs you.',
              },
              {
                icon: Shield,
                title: 'Zero code changes',
                desc: 'Just swap the base URL in your OpenAI/Anthropic SDK. Same request format, same response format.',
              },
            ].map((feature) => (
              <div key={feature.title} className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28] hover:border-[#2a2a35] transition-colors">
                <feature.icon className="w-6 h-6 text-[#6366f1] mb-3" />
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-6 border-t border-[#1e1e28]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Simple pricing</h2>
          <p className="text-gray-400 mb-12">Start free. Upgrade when you need more.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
              <h3 className="text-white font-semibold">Free</h3>
              <p className="text-3xl font-bold text-white mt-2">$0<span className="text-base text-gray-500">/mo</span></p>
              <ul className="mt-4 space-y-2 text-sm text-gray-400 text-left">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 1 project</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 3 virtual keys</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Loop detection</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Budget caps</li>
              </ul>
              <Link href="/signup" className="block mt-6 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm font-medium hover:border-[#3a3a45] transition-colors text-center">
                Get Started
              </Link>
            </div>
            <div className="p-6 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/30 relative">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#6366f1] text-white text-xs rounded font-medium">POPULAR</span>
              <h3 className="text-white font-semibold">Pro</h3>
              <p className="text-3xl font-bold text-white mt-2">$29<span className="text-base text-gray-500">/mo</span></p>
              <ul className="mt-4 space-y-2 text-sm text-gray-400 text-left">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 10 projects</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited keys</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Smart routing</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Email alerts</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 30-day log retention</li>
              </ul>
              <Link href="/signup" className="block mt-6 py-2.5 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#5558e6] transition-colors text-center">
                Start Pro Trial
              </Link>
            </div>
            <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
              <h3 className="text-white font-semibold">Team</h3>
              <p className="text-3xl font-bold text-white mt-2">$99<span className="text-base text-gray-500">/mo</span></p>
              <ul className="mt-4 space-y-2 text-sm text-gray-400 text-left">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited projects</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Team management</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Slack alerts</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 90-day log retention</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority support</li>
              </ul>
              <Link href="/signup" className="block mt-6 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm font-medium hover:border-[#3a3a45] transition-colors text-center">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-[#1e1e28]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stop guessing your AI bill</h2>
          <p className="text-gray-400 mb-8">Set up in 2 minutes. No code changes needed. Free to start.</p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#6366f1] text-white font-medium hover:bg-[#5558e6] transition-colors"
          >
            Create Free Account <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#1e1e28]">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-sm text-gray-600">
            Spend<span className="text-gray-500">Lens</span>
          </span>
          <span className="text-sm text-gray-600">© 2025</span>
        </div>
      </footer>
    </div>
  )
}

function Key({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78Zm0 0L15.5 5.5m0 0 3 3L22 5l-3-3m-3.5 3.5L19 4" />
    </svg>
  )
}
