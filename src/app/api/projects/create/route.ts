import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const formData = await request.formData()
  const name = formData.get('name') as string
  const orgId = formData.get('org_id') as string
  const supabase = await createClient()

  const { error } = await supabase
    .from('projects')
    .insert({ name, org_id: orgId })

  if (error) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/projects?error=${encodeURIComponent(error.message)}`,
      { status: 302 }
    )
  }

  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/projects`,
    { status: 302 }
  )
}
