import { createClient } from '@/lib/supabase/server'
import { Plus, Key, Eye, EyeOff, Copy } from 'lucide-react'
import Link from 'next/link'

export default async function KeysPage() {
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
    .select('id, name')
    .eq('org_id', orgId)

  const projectIds = projects?.map(p => p.id) || []

  const { data: apiKeys } = await supabase
    .from('api_keys')
    .select('*')
    .in('project_id', projectIds)
    .order('created_at', { ascending: false })

  const projectMap = Object.fromEntries(projects?.map(p => [p.id, p.name]) || [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">API Keys</h1>
          <p className="text-sm text-gray-500 mt-1">
            Virtual keys with budget caps — route through SpendLens to control costs
          </p>
        </div>
      </div>

      {/* Create Key Form */}
      <div className="p-6 rounded-xl bg-[#12121a] border border-[#1e1e28]">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-[#6366f1]" />
          Create New Key
        </h2>
        <form action="/api/keys/create" method="post" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Project</label>
            <select
              name="project_id"
              required
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm focus:outline-none focus:border-[#6366f1] transition-colors"
            >
              {projects?.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Production GPT-4"
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#6366f1] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Provider</label>
            <select
              name="provider"
              required
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm focus:outline-none focus:border-[#6366f1] transition-colors"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
              <option value="google">Google AI</option>
              <option value="bedrock">AWS Bedrock</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Real API Key</label>
            <input
              type="password"
              name="real_key"
              required
              placeholder="sk-... / sk-ant-..."
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#6366f1] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Daily Budget ($)</label>
            <input
              type="number"
              name="budget_daily"
              step="0.01"
              placeholder="10.00"
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#6366f1] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Monthly Budget ($)</label>
            <input
              type="number"
              name="budget_monthly"
              step="0.01"
              placeholder="100.00"
              className="w-full px-3 py-2.5 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#6366f1] transition-colors"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#5558e6] transition-colors"
            >
              Generate Virtual Key
            </button>
          </div>
        </form>
      </div>

      {/* Keys List */}
      {(!apiKeys || apiKeys.length === 0) ? (
        <div className="text-center py-12 rounded-xl bg-[#12121a] border border-[#1e1e28]">
          <Key className="w-12 h-12 mx-auto mb-4 text-gray-600" />
          <h2 className="text-lg font-medium text-white mb-2">No API keys yet</h2>
          <p className="text-gray-500">Create one above to start routing through SpendLens</p>
        </div>
      ) : (
        <div className="space-y-3">
          {apiKeys.map((key) => (
            <div
              key={key.id}
              className="p-5 rounded-xl bg-[#12121a] border border-[#1e1e28] hover:border-[#2a2a35] transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    key.provider === 'openai' ? 'bg-emerald-400/10' :
                    key.provider === 'anthropic' ? 'bg-amber-400/10' :
                    key.provider === 'google' ? 'bg-blue-400/10' :
                    'bg-purple-400/10'
                  }`}>
                    <Key className={`w-4 h-4 ${
                      key.provider === 'openai' ? 'text-emerald-400' :
                      key.provider === 'anthropic' ? 'text-amber-400' :
                      key.provider === 'google' ? 'text-blue-400' :
                      'text-purple-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{key.name}</h3>
                    <p className="text-xs text-gray-500">{projectMap[key.project_id]} · {key.provider}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded font-medium ${
                    key.is_active ? 'bg-emerald-400/10 text-emerald-400' : 'bg-gray-400/10 text-gray-500'
                  }`}>
                    {key.is_active ? 'Active' : 'Disabled'}
                  </span>
                  <form action="/api/keys/toggle" method="post">
                    <input type="hidden" name="key_id" value={key.id} />
                    <button type="submit" className="text-xs text-gray-600 hover:text-white transition-colors">
                      {key.is_active ? 'Disable' : 'Enable'}
                    </button>
                  </form>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Key Prefix</span>
                  <p className="text-white font-mono mt-0.5">{key.key_prefix}••••</p>
                </div>
                <div>
                  <span className="text-gray-500">Total Spend</span>
                  <p className="text-white font-mono mt-0.5">${Number(key.total_spend).toFixed(4)}</p>
                </div>
                <div>
                  <span className="text-gray-500">Requests</span>
                  <p className="text-white font-mono mt-0.5">{key.total_requests}</p>
                </div>
                <div>
                  <span className="text-gray-500">Daily / Monthly</span>
                  <p className="text-white font-mono mt-0.5">${Number(key.budget_daily || 0).toFixed(2)} / ${Number(key.budget_monthly || 0).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Usage Note */}
      <div className="p-4 rounded-lg bg-[#6366f1]/5 border border-[#6366f1]/10">
        <p className="text-sm text-gray-400">
          <strong className="text-[#6366f1]">How to use:</strong> Replace your real API key with the virtual key prefix shown above. 
          Requests go through SpendLens proxy → budget checks → your real key.{' '}
          <Link href="/docs" className="text-[#6366f1] hover:underline">Read docs →</Link>
        </p>
      </div>
    </div>
  )
}
