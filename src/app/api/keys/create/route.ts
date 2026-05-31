import { createClient } from '@/lib/supabase/server'
import { encrypt, hashKey } from '@/lib/encryption'
import { NextResponse } from 'next/server'
import { randomBytes } from 'crypto'

export async function POST(request: Request) {
  const formData = await request.formData()
  const projectId = formData.get('project_id') as string
  const name = formData.get('name') as string
  const provider = formData.get('provider') as string
  const realKey = formData.get('real_key') as string
  const budgetDaily = formData.get('budget_daily') as string
  const budgetMonthly = formData.get('budget_monthly') as string
  const supabase = await createClient()

  // Generate virtual key: sl_<provider>_<random>
  const randomSuffix = randomBytes(16).toString('hex')
  const virtualKey = `sl_${provider}_${randomSuffix}`
  const keyPrefix = virtualKey.slice(0, 12)
  const keyHash = hashKey(virtualKey)
  const realKeyEncrypted = encrypt(realKey)

  const { error } = await supabase
    .from('api_keys')
    .insert({
      project_id: projectId,
      name,
      key_prefix: keyPrefix,
      key_hash: keyHash,
      provider,
      real_key_encrypted: realKeyEncrypted,
      budget_daily: budgetDaily ? parseFloat(budgetDaily) : null,
      budget_monthly: budgetMonthly ? parseFloat(budgetMonthly) : null,
    })

  if (error) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/keys?error=${encodeURIComponent(error.message)}`,
      { status: 302 }
    )
  }

  // TODO: Show the full virtual key to the user once (it won't be stored in plaintext)
  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/keys?created=1`,
    { status: 302 }
  )
}
