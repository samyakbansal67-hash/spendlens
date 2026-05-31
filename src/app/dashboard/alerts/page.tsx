import { createClient } from '@/lib/supabase/server'
import { Bell, AlertTriangle, DollarSign, Zap, Shield } from 'lucide-react'

export default async function AlertsPage() {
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

  const { data: alerts } = await supabase
    .from('alerts')
    .select('*')
    .in('project_id', projectIds)
    .order('created_at', { ascending: false })
    .limit(50)

  const typeConfig: Record<string, { icon: typeof Bell; color: string; bg: string }> = {
    budget_50: { icon: DollarSign, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    budget_80: { icon: DollarSign, color: 'text-orange-400', bg: 'bg-orange-400/10' },
    budget_100: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-400/10' },
    loop_detected: { icon: Zap, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    model_routed: { icon: Shield, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    key_disabled: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-400/10' },
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Alerts</h1>
          <p className="text-sm text-gray-500 mt-1">Budget warnings, loop detections, and routing events</p>
        </div>
        <form action="/api/alerts/mark-read" method="post">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#16161a] border border-[#2a2a35] text-gray-300 text-sm hover:border-[#3a3a45] transition-colors"
          >
            Mark all read
          </button>
        </form>
      </div>

      {(!alerts || alerts.length === 0) ? (
        <div className="text-center py-20 rounded-xl bg-[#12121a] border border-[#1e1e28]">
          <Bell className="w-12 h-12 mx-auto mb-4 text-gray-600" />
          <h2 className="text-lg font-medium text-white mb-2">No alerts</h2>
          <p className="text-gray-500">You&apos;re all caught up</p>
        </div>
      ) : (
        <div className="space-y-2">
          {alerts.map((alert) => {
            const config = typeConfig[alert.type] || { icon: Bell, color: 'text-gray-400', bg: 'bg-gray-400/10' }
            return (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border transition-colors ${
                  alert.is_read
                    ? 'bg-[#12121a] border-[#1e1e28] opacity-60'
                    : 'bg-[#12121a] border-[#2a2a35]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${config.bg} mt-0.5`}>
                    <config.icon className={`w-4 h-4 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${config.bg} ${config.color}`}>
                        {alert.type.replace(/_/g, ' ')}
                      </span>
                      {!alert.is_read && (
                        <span className="w-2 h-2 rounded-full bg-[#6366f1]" />
                      )}
                    </div>
                    <p className="text-sm text-gray-300">{alert.message}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {new Date(alert.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
