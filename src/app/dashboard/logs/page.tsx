export default function LogsPage() {
  const logs = [
    { id: 'req_8x2k', key: 'prod-openai', model: 'gpt-4o', tokens: 2340, cost: 0.12, latency: '1.2s', status: 'passed', time: '2s ago' },
    { id: 'req_7m9p', key: 'staging-openai', model: 'claude-3.5-sonnet', tokens: 1102, cost: 0.08, latency: '0.9s', status: 'passed', time: '15s ago' },
    { id: 'req_4j1w', key: 'dev-testing', model: 'gpt-4o-mini', tokens: 890, cost: 0.01, latency: '-', status: 'blocked', time: '1m ago', reason: 'Budget cap reached' },
    { id: 'req_3v8n', key: 'prod-openai', model: 'gpt-4o', tokens: 4521, cost: 0.23, latency: '2.1s', status: 'passed', time: '3m ago' },
    { id: 'req_2q5r', key: 'prod-anthropic', model: 'claude-3-opus', tokens: 12400, cost: 0.62, latency: '3.4s', status: 'passed', time: '5m ago' },
    { id: 'req_1t6y', key: 'dev-testing', model: 'gpt-4o-mini', tokens: 210, cost: 0.002, latency: '-', status: 'blocked', time: '6m ago', reason: 'Loop detected (7 identical calls)' },
    { id: 'req_0h3d', key: 'prod-openai', model: 'gpt-4o', tokens: 8900, cost: 0.44, latency: '1.8s', status: 'passed', time: '8m ago' },
    { id: 'req_9f7a', key: 'staging-openai', model: 'gpt-4o-mini', tokens: 540, cost: 0.003, latency: '0.4s', status: 'passed', time: '10m ago' },
  ]

  return (
    <div className="max-w-[1100px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[24px] font-bold text-purple-deeper tracking-tight">Request Logs</h1>
          <p className="mt-1 text-[14px] text-purple-light">Every API call routed through SpendLens, with cost and status.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-full bg-lavender text-purple-soft text-[13px] font-medium hover:bg-lavender-2 transition-colors">
            Filter
          </button>
          <button className="px-4 py-2 rounded-full bg-lavender text-purple-soft text-[13px] font-medium hover:bg-lavender-2 transition-colors">
            Export CSV
          </button>
        </div>
      </div>

      <div className="glass rounded-[24px] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-[12px] text-purple-light uppercase tracking-wider border-b border-[#e8e2f8] bg-lavender/30">
              <th className="text-left p-4 font-medium">Request ID</th>
              <th className="text-left p-4 font-medium">Key</th>
              <th className="text-left p-4 font-medium">Model</th>
              <th className="text-left p-4 font-medium">Tokens</th>
              <th className="text-left p-4 font-medium">Cost</th>
              <th className="text-left p-4 font-medium">Latency</th>
              <th className="text-left p-4 font-medium">Status</th>
              <th className="text-right p-4 font-medium">Time</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {logs.map((l) => (
              <tr key={l.id} className="border-b border-[#f0e9df]/50 last:border-0 hover:bg-lavender/20 transition-colors">
                <td className="p-4 font-mono text-[12px] text-purple-muted">{l.id}</td>
                <td className="p-4 font-mono text-[12px] text-purple-soft">{l.key}</td>
                <td className="p-4 text-purple-deeper">{l.model}</td>
                <td className="p-4 text-purple-light">{l.tokens.toLocaleString()}</td>
                <td className="p-4 font-semibold text-purple-deeper">${l.cost.toFixed(2)}</td>
                <td className="p-4 text-purple-light">{l.latency}</td>
                <td className="p-4">
                  {l.status === 'passed' ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600">✓ Passed</span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-600" title={l.reason}>✕ Blocked</span>
                  )}
                </td>
                <td className="p-4 text-right text-purple-light">{l.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
