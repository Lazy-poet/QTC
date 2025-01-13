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
