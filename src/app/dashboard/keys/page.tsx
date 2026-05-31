export default function KeysPage() {
  const keys = [
    { name: 'prod-openai', project: 'Production API', provider: 'OpenAI', budget: '$50/mo', used: 82, status: 'active' },
    { name: 'prod-anthropic', project: 'Production API', provider: 'Anthropic', budget: '$100/mo', used: 64, status: 'active' },
    { name: 'staging-openai', project: 'Staging', provider: 'OpenAI', budget: '$20/mo', used: 45, status: 'active' },
    { name: 'dev-testing', project: 'R&D', provider: 'OpenAI', budget: '$5/mo', used: 95, status: 'paused' },
  ]

  return (
    <div className="max-w-[1100px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[24px] font-bold text-purple-deeper tracking-tight">API Keys</h1>
          <p className="mt-1 text-[14px] text-purple-light">Virtual keys with built-in budget caps and loop detection.</p>
        </div>
        <button className="px-5 py-2.5 rounded-full bg-purple text-white text-[14px] font-medium hover:bg-purple-dark transition-all shadow-purple active:scale-[0.98]">
          + Create Key
        </button>
      </div>

      <div className="glass rounded-[24px] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-[12px] text-purple-light uppercase tracking-wider border-b border-[#e8e2f8] bg-lavender/30">
              <th className="text-left p-4 font-medium">Key Name</th>
              <th className="text-left p-4 font-medium">Project</th>
              <th className="text-left p-4 font-medium">Provider</th>
              <th className="text-left p-4 font-medium">Budget</th>
              <th className="text-left p-4 font-medium">Usage</th>
              <th className="text-left p-4 font-medium">Status</th>
              <th className="text-right p-4 font-medium"></th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {keys.map((k) => (
              <tr key={k.name} className="border-b border-[#f0e9df]/50 last:border-0 hover:bg-lavender/20 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-purple/10 flex items-center justify-center">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7b6cf2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 6.5m0 0 3 3L22 4l-3-3-3.5 5.5Z"/></svg>
                    </div>
                    <span className="font-mono text-[12px] text-purple-soft font-medium">sl_{k.name}</span>
                  </div>
                </td>
                <td className="p-4 text-purple-deeper">{k.project}</td>
                <td className="p-4 text-purple-light">{k.provider}</td>
                <td className="p-4 font-semibold text-purple-deeper">{k.budget}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 rounded-full bg-lavender overflow-hidden">
                      <div
                        className={`h-full rounded-full ${k.used > 80 ? 'bg-rose-400' : k.used > 60 ? 'bg-amber-300' : 'bg-emerald-300'}`}
                        style={{ width: `${k.used}%` }}
                      />
                    </div>
                    <span className="text-[12px] text-purple-light">{k.used}%</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                    k.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {k.status === 'active' ? '● Active' : '● Paused'}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-[12px] text-purple hover:text-purple-dark transition-colors font-medium">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
