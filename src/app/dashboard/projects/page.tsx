import { createClient } from '@/lib/supabase/server'
import { Plus, FolderKanban, DollarSign, Key } from 'lucide-react'
import Link from 'next/link'

export default async function ProjectsPage() {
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
    .select('*')
    .eq('org_id', orgId)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-sm text-gray-500 mt-1">Organize your API keys and budgets by project</p>
        </div>
        <CreateProjectButton orgId={orgId} />
      </div>

      {(!projects || projects.length === 0) ? (
        <div className="text-center py-20 rounded-xl bg-[#12121a] border border-[#1e1e28]">
          <FolderKanban className="w-12 h-12 mx-auto mb-4 text-gray-600" />
          <h2 className="text-lg font-medium text-white mb-2">No projects yet</h2>
          <p className="text-gray-500 mb-6">Create your first project to start managing AI costs</p>
          <CreateProjectButton orgId={orgId} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-5 rounded-xl bg-[#12121a] border border-[#1e1e28] hover:border-[#2a2a35] transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium">{project.name}</h3>
                <form action="/api/projects/delete" method="post">
                  <input type="hidden" name="project_id" value={project.id} />
                  <button type="submit" className="text-xs text-gray-600 hover:text-red-400 transition-colors">
                    Delete
                  </button>
                </form>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5" /> Daily budget
                  </span>
                  <span className="text-white font-mono">${Number(project.budget_daily).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5" /> Monthly budget
                  </span>
                  <span className="text-white font-mono">${Number(project.budget_monthly).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5" /> Loop kill
                  </span>
                  <span className={`font-medium ${project.auto_kill_loops ? 'text-emerald-400' : 'text-gray-500'}`}>
                    {project.auto_kill_loops ? 'On' : 'Off'}
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#1e1e28]">
                <Link
                  href={`/dashboard/keys?project=${project.id}`}
                  className="text-sm text-[#6366f1] hover:underline"
                >
                  Manage keys →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function CreateProjectButton({ orgId }: { orgId: string | undefined }) {
  return (
    <form action="/api/projects/create" method="post" className="flex gap-2">
      <input type="hidden" name="org_id" value={orgId || ''} />
      <input
        type="text"
        name="name"
        required
        placeholder="Project name"
        className="px-3 py-2 rounded-lg bg-[#16161a] border border-[#2a2a35] text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#6366f1] transition-colors"
      />
      <button
        type="submit"
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#5558e6] transition-colors"
      >
        <Plus className="w-4 h-4" />
        Create
      </button>
    </form>
  )
}
