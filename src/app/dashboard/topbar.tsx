import { createClient } from '@/lib/supabase/server'
import { Bell } from 'lucide-react'
import Link from 'next/link'

export async function DashboardTopbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-[#0e0e14]/80 backdrop-blur-md border-b border-[#1e1e28] flex items-center justify-between px-6 z-30">
      <div />

      <div className="flex items-center gap-4">
        {/* Alerts */}
        <Link
          href="/dashboard/alerts"
          className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#16161a] transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#6366f1] rounded-full" />
        </Link>

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#6366f1]/20 border border-[#6366f1]/30 flex items-center justify-center text-[#6366f1] text-sm font-medium">
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className="text-sm text-gray-300 hidden md:block">{user?.email}</span>
        </div>
      </div>
    </header>
  )
}
