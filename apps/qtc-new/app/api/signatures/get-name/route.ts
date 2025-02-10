import { createClient as createApiClient } from '@qtc-repo/common/supabase/server'
import { NextRequest } from 'next/server'
import { getAuth } from '@clerk/nextjs/server'

export async function GET(req: NextRequest) {
  const { getToken } = getAuth(req)
  const token = await getToken({ template: 'supabase' })
  const supabase = await createApiClient(token ?? '')

  let { data, error } = await supabase.rpc('new_signature_file_name')

  if (error) console.error('error', error)

  return new Response(JSON.stringify({ filename: data, error: false }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}
