import { createClient } from '@/lib/supabase/server'
import { DollarSign, Zap, Key, AlertTriangle, TrendingDown, ArrowRight } from 'lucide-react'
import Link from 'next/link'

async function getDashboardData(userId: string) {
  const supabase = await createClient()

  // Get user's org
  const { data: memberships } = await supabase
    .from('org_members')
    .select('org_id')
    .eq('user_id', userId)
    .limit(1)

  if (!memberships?.length) {
    return { totalSpend: 0, totalRequests: 0, activeKeys: 0, alerts: 0, recentLogs: [], dailySpend: [] }
  }

  const orgId = memberships[0].org_id

  // Get org projects
  const { data: projects } = await supabase
    .from('projects')
    .select('id')
    .eq('org_id', orgId)

  const projectIds = projects?.map(p => p.id) || []

  if (!projectIds.length) {
    return { totalSpend: 0, totalRequests: 0, activeKeys: 0, alerts: 0, recentLogs: [], dailySpend: [] }
  }

  // Total spend this month
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
  
  const { data: monthLogs } = await supabase
    .from('request_logs')
    .select('cost_usd, created_at, model, status')
    .in('project_id', projectIds)
    .gte('created_at', monthStart)
    .order('created_at', { ascending: false })

  const totalSpend = monthLogs?.reduce((sum, l) => sum + Number(l.cost_usd), 0) || 0
  const totalRequests = monthLogs?.length || 0

  // Active keys
  const { data: keys } = await supabase
    .from('api_keys')
    .select('id, is_active')
    .in('project_id', projectIds)
    .eq('is_active', true)

  const activeKeys = keys?.length || 0

  // Unread alerts
  const { data: alertsData } = await supabase
    .from('alerts')
    .select('id')
    .in('project_id', projectIds)
    .eq('is_read', false)

  const alerts = alertsData?.length || 0

  // Recent logs (last 10)
  const recentLogs = monthLogs?.slice(0, 10) || []

  // Daily spend for chart (last 30 days)
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString()
  const { data: dailyLogs } = await supabase
    .from('request_logs')
    .select('cost_usd, created_at')
    .in('project_id', projectIds)
    .gte('created_at', thirtyDaysAgo)

  // Aggregate by day
  const dailySpend: { date: string; spend: number }[] = []
  const spendByDay: Record<string, number> = {}
  dailyLogs?.forEach(l => {
    const day = new Date(l.created_at).toISOString().split('T')[0]
    spendByDay[day] = (spendByDay[day] || 0) + Number(l.cost_usd)
  })
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
    const key = d.toISOString().split('T')[0]
    dailySpend.push({ date: key, spend: spendByDay[key] || 0 })
  }

  return { totalSpend, totalRequests, activeKeys, alerts, recentLogs, dailySpend }
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const data = await getDashboardData(user.id)

  const stats = [
    { label: 'Monthly Spend', value: `$${data.totalSpend.toFixed(2)}`, icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'Requests', value: data.totalRequests.toLocaleString(), icon: Zap, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Active Keys', value: data.activeKeys.toString(), icon: Key, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Alerts', value: data.alerts.toString(), icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Your AI spending at a glance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-xl bg-[#12121a] border border-[#1e1e28] hover:border-[#2a2a35] transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{stat.label}</span>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Spend Chart */}
      <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
        <h2 className="text-lg font-semibold text-white mb-4">Daily Spend (30 days)</h2>
        <div className="h-64 flex items-end gap-1">
          {data.dailySpend.map((d) => {
            const maxSpend = Math.max(...data.dailySpend.map(x => x.spend), 0.01)
            const height = (d.spend / maxSpend) * 100
            return (
              <div
                key={d.date}
                className="flex-1 group relative"
              >
                <div
                  className="w-full bg-[#6366f1]/60 rounded-t hover:bg-[#6366f1] transition-colors cursor-pointer min-h-[2px]"
                  style={{ height: `${Math.max(height, 1)}%` }}
                />
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1e1e28] rounded text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {d.date}: ${d.spend.toFixed(4)}
                </div>
              </div>
            )
          })}
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-600">
          <span>30 days ago</span>
          <span>Today</span>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Recent Requests</h2>
          <Link href="/dashboard/logs" className="text-sm text-[#6366f1] hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {data.recentLogs.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            <Zap className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No requests yet. Create an API key to start tracking.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 border-b border-[#1e1e28]">
                  <th className="text-left pb-3 font-medium">Model</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                  <th className="text-right pb-3 font-medium">Cost</th>
                  <th className="text-right pb-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e1e28]">
                {data.recentLogs.map((log, i) => (
                  <tr key={i} className="text-gray-300">
                    <td className="py-3 font-mono text-xs">{log.model}</td>
                    <td className="py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                        log.status === 'success' ? 'bg-emerald-400/10 text-emerald-400' :
                        log.status === 'budget_exceeded' ? 'bg-red-400/10 text-red-400' :
                        log.status === 'loop_killed' ? 'bg-amber-400/10 text-amber-400' :
                        'bg-gray-400/10 text-gray-400'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono text-xs">${Number(log.cost_usd).toFixed(6)}</td>
                    <td className="py-3 text-right text-gray-500 text-xs">
                      {new Date(log.created_at).toLocaleTimeString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/dashboard/keys"
          className="p-5 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/20 hover:border-[#6366f1]/40 transition-colors group"
        >
          <Key className="w-5 h-5 text-[#6366f1] mb-2" />
          <h3 className="text-white font-medium">Create API Key</h3>
          <p className="text-sm text-gray-500 mt-1">Generate a virtual key with budget caps</p>
        </Link>
        <Link
          href="/dashboard/projects"
          className="p-5 rounded-xl bg-emerald-400/10 border border-emerald-400/20 hover:border-emerald-400/40 transition-colors group"
        >
          <TrendingDown className="w-5 h-5 text-emerald-400 mb-2" />
          <h3 className="text-white font-medium">Set Budgets</h3>
          <p className="text-sm text-gray-500 mt-1">Configure daily & monthly spend limits</p>
        </Link>
        <Link
          href="/dashboard/alerts"
          className="p-5 rounded-xl bg-amber-400/10 border border-amber-400/20 hover:border-amber-400/40 transition-colors group"
        >
          <AlertTriangle className="w-5 h-5 text-amber-400 mb-2" />
          <h3 className="text-white font-medium">Review Alerts</h3>
          <p className="text-sm text-gray-500 mt-1">Check budget warnings & loop detections</p>
        </Link>
      </div>
    </div>
  )
}
