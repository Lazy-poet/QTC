import type { NextApiRequest, NextApiResponse } from 'next'
import createApiClient from '@qtc-repo/common/supabase/api'

export async function upsertCustomer(req: NextApiRequest, res: NextApiResponse, customerData: Record<string, any>) {
  console.log('CONNECTING TO DATABASE')
  const supabase = createApiClient(req, res)
  console.log('DATABASE CONNECTED')

  console.log('UPSERTING CUSTOMER')
  let { data, error } = await supabase.rpc('upsert_customer', { p_cust: customerData })
  console.log('UPSERTING CUSTOMER--- DONE')

  if (error) console.error('error', error)

  return { data, error }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') {
      res.status(405).setHeader('Allow', 'POST').end()
      return
    }
    const { data, error } = await upsertCustomer(req, res, req.body)
    res.status(200).json({ error, data })
  } catch (e: any) {
    res.status(500).json({ error: true, message: e.message })
  }
}
