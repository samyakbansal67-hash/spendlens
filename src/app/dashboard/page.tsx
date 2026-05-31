export default function DashboardOverview() {
  return (
    <div className="max-w-[1100px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[26px] md:text-[32px] font-bold text-purple-deeper tracking-tight leading-[1.1]">
          Good morning ☀️
        </h1>
        <p className="mt-1.5 text-[14px] text-purple-light">Here&apos;s your AI spend at a glance.</p>
      </div>

      {/* Spend cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Today', value: '$12.48', change: '-8%', good: true, icon: '📅' },
          { label: 'This Week', value: '$84.32', change: '+12%', good: false, icon: '📊' },
          { label: 'This Month', value: '$342.10', change: '-3%', good: true, icon: '🗓️' },
        ].map((card) => (
          <div
            key={card.label}
            className="shine glass rounded-[24px] p-6 hover:shadow-[0_8px_30px_-12px_rgba(60,40,120,0.18)] transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] text-purple-light font-medium">{card.icon} {card.label}</span>
              <span className={`text-[12px] font-semibold px-2 py-0.5 rounded-full ${
                card.good ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {card.change}
              </span>
            </div>
            <div className="text-[28px] font-bold text-purple-deeper tracking-tight">{card.value}</div>
          </div>
        ))}
      </div>

      {/* Two column: Chart + Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {/* Chart placeholder */}
        <div className="md:col-span-2 glass rounded-[24px] p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[16px] font-semibold text-purple-deeper">Daily Spend</h2>
            <div className="flex items-center gap-1.5 text-[12px] text-purple-light">
              <button className="px-3 py-1 rounded-full bg-lavender text-purple-soft font-medium">7d</button>
              <button className="px-3 py-1 rounded-full hover:bg-lavender/50 transition-colors">30d</button>
              <button className="px-3 py-1 rounded-full hover:bg-lavender/50 transition-colors">90d</button>
            </div>
          </div>
          {/* Simulated chart bars */}
          <div className="flex items-end gap-2 h-[180px]">
            {[38, 52, 45, 68, 42, 55, 35].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-purple to-[#a17af0] transition-all hover:opacity-80"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] text-purple-light">
                  {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Budget alerts */}
        <div className="glass rounded-[24px] p-6">
          <h2 className="text-[16px] font-semibold text-purple-deeper mb-4">Budget Alerts</h2>
          <div className="space-y-3">
            {[
              { key: 'Production API', pct: 82, color: 'bg-amber-300' },
              { key: 'Staging Key', pct: 45, color: 'bg-emerald-300' },
              { key: 'Dev Testing', pct: 95, color: 'bg-rose-400' },
            ].map((a) => (
              <div key={a.key}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[13px] text-purple-soft font-medium">{a.key}</span>
                  <span className="text-[12px] font-semibold text-purple-soft">{a.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-lavender overflow-hidden">
                  <div className={`h-full rounded-full ${a.color}`} style={{ width: `${a.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent requests */}
      <div className="glass rounded-[24px] p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[16px] font-semibold text-purple-deeper">Recent Requests</h2>
          <a href="/dashboard/logs" className="text-[13px] text-purple font-medium hover:text-purple-dark transition-colors">
            View all →
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-[12px] text-purple-light uppercase tracking-wider border-b border-[#f0e9df]">
                <th className="text-left pb-3 font-medium">Key</th>
                <th className="text-left pb-3 font-medium">Model</th>
                <th className="text-left pb-3 font-medium">Tokens</th>
                <th className="text-left pb-3 font-medium">Cost</th>
                <th className="text-left pb-3 font-medium">Status</th>
                <th className="text-right pb-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {[
                { key: 'prod-key-1', model: 'gpt-4o', tokens: '2,340', cost: '$0.12', status: 'ok', time: '2s ago' },
                { key: 'staging-key', model: 'claude-3.5', tokens: '1,102', cost: '$0.08', status: 'ok', time: '15s ago' },
                { key: 'dev-key-3', model: 'gpt-4o-mini', tokens: '890', cost: '$0.01', status: 'blocked', time: '1m ago' },
                { key: 'prod-key-1', model: 'gpt-4o', tokens: '4,521', cost: '$0.23', status: 'ok', time: '3m ago' },
                { key: 'prod-key-2', model: 'claude-3-opus', tokens: '12,400', cost: '$0.62', status: 'ok', time: '5m ago' },
              ].map((r, i) => (
                <tr key={i} className="border-b border-[#f0e9df]/50 last:border-0 hover:bg-lavender/20 transition-colors">
                  <td className="py-3 font-mono text-purple-soft text-[12px]">{r.key}</td>
                  <td className="py-3 text-purple-deeper">{r.model}</td>
                  <td className="py-3 text-purple-light">{r.tokens}</td>
                  <td className="py-3 font-semibold text-purple-deeper">{r.cost}</td>
                  <td className="py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      r.status === 'ok' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {r.status === 'ok' ? '✓ Passed' : '✕ Blocked'}
                    </span>
                  </td>
                  <td className="py-3 text-right text-purple-light">{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
