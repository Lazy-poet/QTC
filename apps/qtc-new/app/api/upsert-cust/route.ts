import type { NextApiRequest, NextApiResponse } from 'next'
import { createClient as createApiClient } from '@qtc-repo/common/supabase/server'
import { NextRequest } from 'next/server'

export async function upsertCustomer(req: NextRequest, customerData: Record<string, any>) {
  console.log('CONNECTING TO DATABASE')
  const supabase = await createApiClient()
  console.log('DATABASE CONNECTED')

  console.log('UPSERTING CUSTOMER')
  let { data, error } = await supabase.rpc('upsert_customer', { p_cust: customerData })
  console.log('UPSERTING CUSTOMER--- DONE')

  if (error) console.error('error', error)

  return { data, error }
}

export async function POST(req: NextRequest) {
  try {
    const { data, error } = await upsertCustomer(req, await req.json())
    return new Response(JSON.stringify({ error, data }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  } catch (e: any) {
    return new Response(JSON.stringify({ error: true, message: e.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }
}
