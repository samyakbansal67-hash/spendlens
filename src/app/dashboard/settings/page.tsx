export default function SettingsPage() {
  return (
    <div className="max-w-[760px]">
      <div className="mb-8">
        <h1 className="text-[24px] font-bold text-purple-deeper tracking-tight">Settings</h1>
        <p className="mt-1 text-[14px] text-purple-light">Manage your account, preferences, and security.</p>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <div className="glass rounded-[24px] p-7 border border-[#e8e2f8]">
          <h2 className="text-[16px] font-semibold text-purple-deeper mb-5">Profile</h2>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple to-[#a17af0] flex items-center justify-center text-white text-[22px] font-bold">
              S
            </div>
            <div>
              <p className="text-[16px] font-semibold text-purple-deeper">Samyak Bansal</p>
              <p className="text-[13px] text-purple-light">samyak@example.com</p>
            </div>
            <button className="ml-auto px-4 py-2 rounded-full border border-[#e4dcff] text-purple text-[13px] font-medium hover:bg-lavender transition-colors">
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-purple-light mb-1.5 uppercase tracking-wider">Full Name</label>
              <input type="text" defaultValue="Samyak Bansal" className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#e8e2f8] text-purple-deeper text-[14px] focus-ring placeholder:text-purple-light/50" />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-purple-light mb-1.5 uppercase tracking-wider">Email</label>
              <input type="email" defaultValue="samyak@example.com" className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#e8e2f8] text-purple-deeper text-[14px] focus-ring placeholder:text-purple-light/50" />
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="glass rounded-[24px] p-7 border border-[#e8e2f8]">
          <h2 className="text-[16px] font-semibold text-purple-deeper mb-5">Security</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/60 border border-[#e8e2f8]">
              <div>
                <p className="text-[14px] font-medium text-purple-deeper">Password</p>
                <p className="text-[12px] text-purple-light">Last changed 30 days ago</p>
              </div>
              <button className="px-4 py-2 rounded-full border border-[#e4dcff] text-purple text-[13px] font-medium hover:bg-lavender transition-colors">
                Change
              </button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/60 border border-[#e8e2f8]">
              <div>
                <p className="text-[14px] font-medium text-purple-deeper">Two-Factor Auth</p>
                <p className="text-[12px] text-purple-light">Not enabled</p>
              </div>
              <button className="px-4 py-2 rounded-full bg-purple text-white text-[13px] font-medium hover:bg-purple-dark transition-all shadow-purple">
                Enable 2FA
              </button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/60 border border-[#e8e2f8]">
              <div>
                <p className="text-[14px] font-medium text-purple-deeper">Active Sessions</p>
                <p className="text-[12px] text-purple-light">1 session — Chrome on Linux</p>
              </div>
              <button className="px-4 py-2 rounded-full border border-rose-200 text-rose-600 text-[13px] font-medium hover:bg-rose-50 transition-colors">
                Revoke All
              </button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass rounded-[24px] p-7 border border-[#e8e2f8]">
          <h2 className="text-[16px] font-semibold text-purple-deeper mb-5">Notifications</h2>
          <div className="space-y-4">
            {[
              { label: 'Budget alerts (50%, 80%, 100%)', on: true },
              { label: 'Loop detection alerts', on: true },
              { label: 'Weekly spend summary', on: false },
              { label: 'New features & updates', on: false },
            ].map((n) => (
              <div key={n.label} className="flex items-center justify-between py-2">
                <span className="text-[14px] text-purple-soft">{n.label}</span>
                <div className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${n.on ? 'bg-purple' : 'bg-[#e8e2f8]'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${n.on ? 'translate-x-5' : ''}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Danger zone */}
        <div className="rounded-[24px] p-7 border border-rose-200 bg-rose-50/30">
          <h2 className="text-[16px] font-semibold text-rose-700 mb-2">Danger Zone</h2>
          <p className="text-[13px] text-rose-600/70 mb-4">Permanently delete your account and all associated data.</p>
          <button className="px-5 py-2.5 rounded-full bg-rose-500 text-white text-[14px] font-medium hover:bg-rose-600 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}
