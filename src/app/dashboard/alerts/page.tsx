export default function AlertsPage() {
  const alerts = [
    { type: 'budget', severity: 'critical', message: 'dev-testing key hit 95% of $5/mo budget', key: 'dev-testing', time: '1m ago', icon: '🔴' },
    { type: 'loop', severity: 'critical', message: '7 identical requests in 10s — key auto-disabled', key: 'dev-testing', time: '6m ago', icon: '🔄' },
    { type: 'budget', severity: 'warning', message: 'prod-openai key reached 82% of $50/mo budget', key: 'prod-openai', time: '2h ago', icon: '🟡' },
    { type: 'budget', severity: 'info', message: 'staging-openai key at 45% of $20/mo budget', key: 'staging-openai', time: '5h ago', icon: '🟢' },
    { type: 'spike', severity: 'warning', message: 'Spend 3x higher than same day last week', key: 'prod-anthropic', time: '8h ago', icon: '📈' },
    { type: 'budget', severity: 'info', message: 'prod-anthropic key at 64% of $100/mo budget', key: 'prod-anthropic', time: '1d ago', icon: '🟢' },
  ]

  return (
    <div className="max-w-[1100px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[24px] font-bold text-purple-deeper tracking-tight">Alerts</h1>
          <p className="mt-1 text-[14px] text-purple-light">Budget warnings, loop detections, and spend anomalies.</p>
        </div>
        <button className="px-5 py-2.5 rounded-full bg-lavender text-purple-soft text-[14px] font-medium hover:bg-lavender-2 transition-colors border border-[#e4dcff]">
          ⚙️ Alert Settings
        </button>
      </div>

      <div className="space-y-3">
        {alerts.map((a, i) => (
          <div
            key={i}
            className={`shine glass rounded-[20px] p-5 flex items-start gap-4 hover:shadow-[0_8px_30px_-12px_rgba(60,40,120,0.18)] transition-shadow ${
              a.severity === 'critical' ? 'border-rose-200' : a.severity === 'warning' ? 'border-amber-200' : 'border-[#e8e2f8]'
            }`}
          >
            <span className="text-[22px] mt-0.5">{a.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  a.severity === 'critical' ? 'bg-rose-50 text-rose-600' : a.severity === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                }`}>
                  {a.severity}
                </span>
                <span className="text-[11px] text-purple-light font-mono">{a.type}</span>
              </div>
              <p className="text-[14px] text-purple-deeper font-medium">{a.message}</p>
              <p className="mt-1 text-[12px] text-purple-light">Key: <span className="font-mono text-purple-soft">{a.key}</span></p>
            </div>
            <span className="text-[12px] text-purple-light whitespace-nowrap">{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
