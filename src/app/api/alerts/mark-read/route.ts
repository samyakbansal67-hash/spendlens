import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/login`, { status: 302 })
  }

  const { data: memberships } = await supabase
    .from('org_members')
    .select('org_id')
    .eq('user_id', user.id)
    .limit(1)

  const orgId = memberships?.[0]?.org_id
  if (!orgId) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/alerts`, { status: 302 })
  }

  const { data: projects } = await supabase
    .from('projects')
    .select('id')
    .eq('org_id', orgId)

  const projectIds = projects?.map(p => p.id) || []

  await supabase
    .from('alerts')
    .update({ is_read: true })
    .in('project_id', projectIds)
    .eq('is_read', false)

  return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/alerts`, { status: 302 })
}
