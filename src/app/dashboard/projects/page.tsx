export default function ProjectsPage() {
  return (
    <div className="max-w-[1100px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[24px] font-bold text-purple-deeper tracking-tight">Projects</h1>
          <p className="mt-1 text-[14px] text-purple-light">Organize your API keys and budgets by project.</p>
        </div>
        <button className="px-5 py-2.5 rounded-full bg-purple text-white text-[14px] font-medium hover:bg-purple-dark transition-all shadow-purple active:scale-[0.98]">
          + New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { name: 'Production API', keys: 4, spend: '$218.40/mo', status: 'active', gradient: 'from-lavender to-[#f0eaff]' },
          { name: 'Staging Environment', keys: 2, spend: '$42.10/mo', status: 'active', gradient: 'from-[#f6f1ea]/70 to-cream' },
          { name: 'R&D Experiments', keys: 3, spend: '$81.60/mo', status: 'paused', gradient: 'from-pink-soft to-[#fff0f5]' },
        ].map((p) => (
          <div key={p.name} className={`shine rounded-[24px] bg-gradient-to-br ${p.gradient} border border-[#e8e2f8] p-6 hover:shadow-[0_8px_30px_-12px_rgba(60,40,120,0.18)] transition-shadow`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple/10 flex items-center justify-center text-[18px]">📁</div>
                <div>
                  <h3 className="text-[16px] font-semibold text-purple-deeper">{p.name}</h3>
                  <span className="text-[12px] text-purple-light">{p.keys} keys</span>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                p.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
              }`}>
                {p.status === 'active' ? '● Active' : '● Paused'}
              </span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[#e8e2f8]/50">
              <span className="text-[14px] text-purple-light">Monthly spend</span>
              <span className="text-[16px] font-bold text-purple-deeper">{p.spend}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
