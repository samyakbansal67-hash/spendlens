import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const formData = await request.formData()
  const keyId = formData.get('key_id') as string
  const supabase = await createClient()

  // Get current state
  const { data: key } = await supabase
    .from('api_keys')
    .select('is_active')
    .eq('id', keyId)
    .single()

  if (!key) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/keys?error=not_found`,
      { status: 302 }
    )
  }

  const { error } = await supabase
    .from('api_keys')
    .update({ is_active: !key.is_active })
    .eq('id', keyId)

  if (error) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/keys?error=${encodeURIComponent(error.message)}`,
      { status: 302 }
    )
  }

  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/keys`,
    { status: 302 }
  )
}
