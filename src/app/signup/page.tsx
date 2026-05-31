import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function SignupPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6 relative">
      <div className="noise" />
      <div className="grid-dots absolute inset-0 opacity-30" />

      {/* Decorative blobs */}
      <div className="absolute top-20 -right-20 w-72 h-72 bg-purple/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -left-20 w-72 h-72 bg-pink/15 rounded-full blur-3xl" />

      <div className="relative w-full max-w-[420px]">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2.5 mb-10">
          <div className="w-10 h-10 rounded-xl bg-purple flex items-center justify-center shadow-purple">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
            </svg>
          </div>
          <span className="text-[22px] font-semibold text-purple-deeper tracking-tight">
            Spend<span className="text-purple">Lens</span>
          </span>
        </Link>

        <div className="glass rounded-[28px] p-8 shadow-[0_8px_30px_rgba(26,21,48,0.14)]">
          <h1 className="text-[26px] font-bold text-purple-deeper tracking-tight">Create your account</h1>
          <p className="mt-1.5 text-[14px] text-purple-light">Free tier — no credit card required</p>

          {/* OAuth buttons */}
          <div className="mt-6 space-y-3">
            <form action="/auth/github" method="post">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 py-3 rounded-full bg-purple-deeper text-white text-[14px] font-medium hover:bg-purple-mid transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                Sign up with GitHub
              </button>
            </form>
            <form action="/auth/google" method="post">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 py-3 rounded-full bg-white border border-[#e8e2f8] text-purple-deeper text-[14px] font-medium hover:bg-lavender transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Sign up with Google
              </button>
            </form>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#e8e2f8]" /></div>
            <div className="relative flex justify-center text-[12px] text-purple-light"><span className="px-3 bg-cream">or sign up with email</span></div>
          </div>

          {/* Email form */}
          <form action="/api/auth/signup" method="post" className="space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-purple-soft mb-1.5">Full name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#e8e2f8] text-purple-deeper text-[14px] focus-ring placeholder:text-purple-light/50 transition-all"
                placeholder="Sam Altman"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-purple-soft mb-1.5">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#e8e2f8] text-purple-deeper text-[14px] focus-ring placeholder:text-purple-light/50 transition-all"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-purple-soft mb-1.5">Password</label>
              <input
                type="password"
                name="password"
                required
                minLength={8}
                className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#e8e2f8] text-purple-deeper text-[14px] focus-ring placeholder:text-purple-light/50 transition-all"
                placeholder="8+ characters"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-purple text-white text-[15px] font-semibold hover:bg-purple-dark transition-all shadow-purple active:scale-[0.98]"
            >
              Create Account
            </button>
          </form>

          <p className="mt-4 text-center text-[12px] text-purple-light/60">
            By signing up, you agree to our Terms and Privacy Policy.
          </p>

          <p className="mt-4 text-center text-[13px] text-purple-light">
            Already have an account?{' '}
            <Link href="/login" className="text-purple font-medium hover:text-purple-dark transition-colors ul-draw">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
