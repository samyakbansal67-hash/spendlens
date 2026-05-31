import { createClient } from '@/lib/supabase/server'
import { ScrollText, Filter } from 'lucide-react'

export default async function LogsPage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string; status?: string; date?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: memberships } = await supabase
    .from('org_members')
    .select('org_id')
    .eq('user_id', user.id)
    .limit(1)

  const orgId = memberships?.[0]?.org_id

  const { data: projects } = await supabase
    .from('projects')
    .select('id')
    .eq('org_id', orgId)

  const projectIds = projects?.map(p => p.id) || []

  // Build query
  let query = supabase
    .from('request_logs')
    .select('*')
    .in('project_id', projectIds)
    .order('created_at', { ascending: false })
    .limit(100)

  if (params.model) query = query.eq('model', params.model)
  if (params.status) query = query.eq('status', params.status)
  if (params.date) query = query.gte('created_at', params.date)

  const { data: logs } = await query

  const statusColors: Record<string, string> = {
    success: 'bg-emerald-400/10 text-emerald-400',
    error: 'bg-red-400/10 text-red-400',
    budget_exceeded: 'bg-red-400/10 text-red-400',
    loop_killed: 'bg-amber-400/10 text-amber-400',
    rate_limited: 'bg-orange-400/10 text-orange-400',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Request Logs</h1>
        <p className="text-sm text-gray-500 mt-1">Every API request routed through SpendLens</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <Filter className="w-4 h-4 text-gray-500" />
        <form className="flex gap-2 flex-wrap">
          <select
            name="status"
            className="px-3 py-1.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-gray-300 text-sm focus:outline-none focus:border-[#6366f1]"
          >
            <option value="">All Status</option>
            <option value="success">Success</option>
            <option value="error">Error</option>
            <option value="budget_exceeded">Budget Exceeded</option>
            <option value="loop_killed">Loop Killed</option>
            <option value="rate_limited">Rate Limited</option>
          </select>
          <input
            type="date"
            name="date"
            className="px-3 py-1.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-gray-300 text-sm focus:outline-none focus:border-[#6366f1]"
          />
          <button
            type="submit"
            className="px-4 py-1.5 rounded-lg bg-[#6366f1] text-white text-sm hover:bg-[#5558e6] transition-colors"
          >
            Filter
          </button>
        </form>
      </div>

      {/* Logs Table */}
      {(!logs || logs.length === 0) ? (
        <div className="text-center py-20 rounded-xl bg-[#12121a] border border-[#1e1e28]">
          <ScrollText className="w-12 h-12 mx-auto mb-4 text-gray-600" />
          <h2 className="text-lg font-medium text-white mb-2">No logs yet</h2>
          <p className="text-gray-500">Start making API requests through SpendLens to see logs here</p>
        </div>
      ) : (
        <div className="rounded-xl bg-[#12121a] border border-[#1e1e28] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 border-b border-[#1e1e28] bg-[#0e0e14]">
                  <th className="text-left px-4 py-3 font-medium">Time</th>
                  <th className="text-left px-4 py-3 font-medium">Model</th>
                  <th className="text-left px-4 py-3 font-medium">Endpoint</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                  <th className="text-right px-4 py-3 font-medium">Tokens</th>
                  <th className="text-right px-4 py-3 font-medium">Cost</th>
                  <th className="text-right px-4 py-3 font-medium">Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e1e28]">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#16161a]/50 transition-colors">
                    <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-white font-mono text-xs">
                      {log.model}
                      {log.routed_from_model && (
                        <span className="text-[#6366f1] ml-1">
                          (routed from {log.routed_from_model})
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-400 font-mono text-xs">
                      {log.endpoint}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${statusColors[log.status] || 'bg-gray-400/10 text-gray-400'}`}>
                        {log.status}
                        {log.is_loop && ' 🔄'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-400 font-mono text-xs">
                      {log.prompt_tokens + log.completion_tokens}
                      <span className="text-gray-600 ml-1">({log.prompt_tokens}+{log.completion_tokens})</span>
                    </td>
                    <td className="px-4 py-3 text-right text-white font-mono text-xs">
                      ${Number(log.cost_usd).toFixed(6)}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-400 text-xs">
                      {log.latency_ms ? `${log.latency_ms}ms` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
