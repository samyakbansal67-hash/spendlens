import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream relative">
      {/* Noise overlay */}
      <div className="noise" />

      {/* Nav */}
      <nav className="relative z-10 w-[min(1180px,calc(100%-32px))] mx-auto flex items-center justify-between py-5 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple flex items-center justify-center shadow-purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <span className="text-[22px] font-semibold text-purple-deeper tracking-tight">
            Spend<span className="text-purple">Lens</span>
          </span>
        </Link>
        <div className="hidden sm:flex items-center gap-8">
          <Link href="#features" className="text-[14px] text-purple-muted hover:text-purple transition-colors ul-draw">Features</Link>
          <Link href="#how" className="text-[14px] text-purple-muted hover:text-purple transition-colors ul-draw">How it works</Link>
          <Link href="/pricing" className="text-[14px] text-purple-muted hover:text-purple transition-colors ul-draw">Pricing</Link>
          <Link href="/login" className="text-[14px] text-purple-muted hover:text-purple transition-colors ul-draw">Log in</Link>
          <Link
            href="/signup"
            className="px-5 py-2.5 rounded-full bg-purple text-white text-[14px] font-medium hover:bg-purple-dark transition-colors shadow-purple active:scale-[0.98]"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 pt-16 pb-20 md:pt-24 md:pb-32">
        <div className="grid-dots absolute inset-0 opacity-40" />
        <div className="relative w-[min(1180px,calc(100%-32px))] mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lavender border border-[#e4dcff] mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 relative pulse-ring text-emerald-400" />
            <span className="text-[12px] font-medium text-purple-soft tracking-wide uppercase">Live — Free to start</span>
          </div>

          <h1 className="text-[42px] md:text-[64px] md:text-[80px] font-bold leading-[0.95] tracking-[-0.03em]">
            <span className="grad-text">Stop AI bill</span>
            <br />
            <span className="text-purple-deeper">surprises.</span>
          </h1>

          <p className="mt-6 md:mt-8 text-[16px] md:text-[19px] text-purple-light max-w-[580px] mx-auto leading-[1.55]">
            SpendLens sits between your app and OpenAI/Anthropic. Set budget caps, kill agent loops, and track every dollar — in real-time.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="px-8 py-3.5 rounded-full bg-purple text-white text-[15px] font-semibold hover:bg-purple-dark transition-all shadow-purple-lg active:scale-[0.98]"
            >
              Start for free →
            </Link>
            <Link
              href="#how"
              className="px-8 py-3.5 rounded-full bg-white/60 border border-[#e4dcff] text-purple-soft text-[15px] font-medium hover:bg-lavender transition-all"
            >
              See how it works
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex items-center justify-center gap-3 text-[13px] text-purple-light">
            <div className="flex -space-x-2">
              {['🟣','🔵','🟢','🟡','🔴'].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-lavender-2 border-2 border-cream flex items-center justify-center text-[14px]">
                  {c}
                </div>
              ))}
            </div>
            <span>Trusted by <strong className="text-purple-soft">500+</strong> developers</span>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-40 -left-20 w-80 h-80 bg-purple/10 rounded-full blur-3xl" />
        <div className="absolute top-60 -right-20 w-80 h-80 bg-pink/20 rounded-full blur-3xl" />
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-16 md:py-24">
        <div className="w-[min(1180px,calc(100%-32px))] mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[12px] font-medium text-purple tracking-[0.18em] uppercase">Features</span>
            <h2 className="mt-3 text-[28px] md:text-[48px] font-bold text-purple-deeper tracking-tight leading-[1.05]">
              Everything you need to<br /><span className="font-display italic text-purple">control AI costs</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                icon: '🛡️',
                title: 'Budget Caps per Key',
                desc: 'Set a dollar limit on each virtual API key. When it hits the cap, requests get a clean 429 — no overages, no surprises.',
                gradient: 'from-lavender to-[#f0eaff]',
                border: 'border-[#e8e2f8]',
              },
              {
                icon: '🔄',
                title: 'Agent Loop Detection',
                desc: '5 identical requests in 10 seconds? Key auto-disables. No more $200 agent loops running all night.',
                gradient: 'from-pink-soft to-[#fff0f5]',
                border: 'border-rose-200',
              },
              {
                icon: '📊',
                title: 'Real-Time Cost Dashboard',
                desc: 'See spend per key, per model, per project — today, this week, this month. Spot anomalies before they become bills.',
                gradient: 'from-cream-2 to-cream',
                border: 'border-[#f0e9df]',
              },
              {
                icon: '⚡',
                title: 'Zero Code Changes',
                desc: 'Swap the base URL in your SDK. Same request format, same response. SpendLens is a transparent proxy.',
                gradient: 'from-lavender to-[#f4f1ff]',
                border: 'border-[#ede9ff]',
              },
            ].map((f) => (
              <div
                key={f.title}
                className={`shine p-7 md:p-9 rounded-[28px] bg-gradient-to-br ${f.gradient} border ${f.border} hover:shadow-[0_8px_30px_-12px_rgba(60,40,120,0.18)] transition-shadow`}
              >
                <span className="text-[32px]">{f.icon}</span>
                <h3 className="mt-4 text-[18px] font-semibold text-purple-deeper">{f.title}</h3>
                <p className="mt-2 text-[14px] text-purple-light leading-[1.55]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 py-16 md:py-24 bg-cream-2/60">
        <div className="noise" />
        <div className="relative w-[min(1180px,calc(100%-32px))] mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[12px] font-medium text-purple tracking-[0.18em] uppercase">How it works</span>
            <h2 className="mt-3 text-[28px] md:text-[48px] font-bold text-purple-deeper tracking-tight leading-[1.05]">
              Three steps. <span className="font-display italic text-purple">Zero headaches.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create virtual keys', desc: 'Add your real OpenAI/Anthropic key. We encrypt it with AES-256 and give you a SpendLens key to use instead.' },
              { step: '02', title: 'Set your budget', desc: 'Attach a dollar cap to each key. Configure loop detection thresholds. Enable alerts for 50%, 80%, 100% usage.' },
              { step: '03', title: 'Swap the base URL', desc: 'Change api.openai.com to your SpendLens proxy URL. Everything else stays the same. You\'re protected.' },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple/10 border border-[#e4dcff] mb-5">
                  <span className="text-[20px] font-bold text-purple font-mono">{s.step}</span>
                </div>
                <h3 className="text-[17px] font-semibold text-purple-deeper">{s.title}</h3>
                <p className="mt-2 text-[14px] text-purple-light leading-[1.55] max-w-[360px] mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Code snippet */}
          <div className="mt-14 max-w-[760px] mx-auto">
            <div className="rounded-[24px] bg-purple-deeper p-6 md:p-9 shadow-[0_32px_80px_rgba(26,21,48,0.28)] relative overflow-hidden">
              <div className="noise opacity-[0.06]" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-300" />
                  <div className="w-3 h-3 rounded-full bg-emerald-300" />
                  <span className="ml-3 text-[12px] text-purple-light font-mono">your-app.js</span>
                </div>
                <pre className="text-[13px] md:text-[14px] leading-[1.7] font-mono overflow-x-auto">
                  <code>
                    <span className="text-purple-light/60">{'// Before — no protection 😬'}</span>{'\n'}
                    <span className="text-[#c4b8ff]">const</span> <span className="text-white">openai</span> <span className="text-pink">=</span> <span className="text-[#c4b8ff]">new</span> <span className="text-white">OpenAI</span>({'{'}{'\n'}
                    {'  '}<span className="text-purple-light">apiKey:</span> <span className="text-emerald-300">'sk-real-key...'</span>{'\n'}
                    {'}'}){'\n\n'}
                    <span className="text-purple-light/60">{'// After — SpendLens protects you 🛡️'}</span>{'\n'}
                    <span className="text-[#c4b8ff]">const</span> <span className="text-white">openai</span> <span className="text-pink">=</span> <span className="text-[#c4b8ff]">new</span> <span className="text-white">OpenAI</span>({'{'}{'\n'}
                    {'  '}<span className="text-purple-light">apiKey:</span> <span className="text-emerald-300">'sl_your_virtual_key'</span>,{'\n'}
                    {'  '}<span className="text-purple-light">baseURL:</span> <span className="text-emerald-300">'https://spendlens.com/api/proxy/openai'</span>{'\n'}
                    {'}'}){'\n'}
                    <span className="text-pink cursor-blink">▎</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-16 md:py-24">
        <div className="w-[min(1180px,calc(100%-32px))] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { value: '$2.3M+', label: 'AI spend tracked' },
              { value: '500+', label: 'Developers trust us' },
              { value: '12K+', label: 'Agent loops killed' },
              { value: '0', label: 'Data breaches' },
            ].map((s) => (
              <div key={s.label} className="text-center p-6 rounded-[24px] bg-white/60 border border-[#e8e2f8]">
                <div className="text-[28px] md:text-[42px] font-bold grad-text leading-[1]">{s.value}</div>
                <div className="mt-2 text-[13px] text-purple-light">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-16 md:py-24">
        <div className="w-[min(900px,calc(100%-32px))] mx-auto px-6 text-center">
          <div className="anim-border p-8 md:p-20 rounded-[28px] md:rounded-[40px]">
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
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
              </svg>
            </div>
            <span className="text-[14px] font-semibold text-purple-deeper">SpendLens</span>
          </div>
          <div className="flex items-center gap-6 text-[13px] text-purple-light">
            <Link href="/pricing" className="hover:text-purple transition-colors">Pricing</Link>
            <Link href="https://github.com" className="hover:text-purple transition-colors">GitHub</Link>
            <Link href="mailto:hello@spendlens.com" className="hover:text-purple transition-colors">Contact</Link>
          </div>
          <p className="text-[12px] text-purple-light/60">© 2026 SpendLens. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
