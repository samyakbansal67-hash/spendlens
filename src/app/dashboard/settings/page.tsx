import { createClient } from '@/lib/supabase/server'
import { Settings as SettingsIcon, User, Building } from 'lucide-react'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account and organization</p>
      </div>

      {/* Profile */}
      <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-[#6366f1]" />
          Profile
        </h2>
        <form action="/api/settings/profile" method="post" className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={profile?.name || ''}
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm focus:outline-none focus:border-[#6366f1] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Email</label>
            <input
              type="email"
              value={user.email || ''}
              disabled
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-gray-500 text-sm cursor-not-allowed"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#5558e6] transition-colors"
          >
            Save Changes
          </button>
        </form>
      </div>

      {/* Organization */}
      <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Building className="w-5 h-5 text-[#6366f1]" />
          Organization
        </h2>
        <form action="/api/settings/org" method="post" className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Organization Name</label>
            <input
              type="text"
              name="org_name"
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm focus:outline-none focus:border-[#6366f1] transition-colors"
              placeholder="Your Company"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#5558e6] transition-colors"
          >
            Update Organization
          </button>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="p-6 rounded-xl bg-red-400/5 border border-red-400/20">
        <h2 className="text-lg font-semibold text-red-400 mb-2">Danger Zone</h2>
        <p className="text-sm text-gray-500 mb-4">
          Deleting your account will permanently remove all your data, projects, and API keys.
        </p>
        <button className="px-4 py-2 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400 text-sm font-medium hover:bg-red-400/20 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  )
}
