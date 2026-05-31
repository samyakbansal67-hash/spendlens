'use client'

import Link from 'next/link'

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 glass border-b border-[#f0e9df]/80">
      <div className="flex items-center justify-between px-6 py-3.5">
        {/* Mobile logo */}
        <Link href="/" className="md:hidden flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purple flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
            </svg>
          </div>
          <span className="text-[16px] font-semibold text-purple-deeper">SpendLens</span>
        </Link>

        {/* Search */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 border border-[#e8e2f8] w-[320px] focus-ring transition-all">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9a93b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <span className="text-[13px] text-purple-light/50">Search keys, projects, logs…</span>
          <kbd className="ml-auto text-[10px] text-purple-light/40 px-1.5 py-0.5 rounded border border-[#e8e2f8] bg-white/40 font-mono">⌘K</kbd>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Alerts bell */}
          <button className="relative w-9 h-9 rounded-xl bg-white/60 border border-[#e8e2f8] flex items-center justify-center hover:bg-lavender transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5a527e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">3</span>
          </button>

          {/* User avatar */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple to-[#a17af0] flex items-center justify-center text-white text-[13px] font-semibold">
            S
          </div>
        </div>
      </div>
    </header>
  )
}
