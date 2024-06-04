import type { NextApiRequest, NextApiResponse } from 'next'
import createApiClient from '@qtc-repo/common/supabase/api'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log('RECEIVED REQUEST TO UPSERT DETAILS')
  try {
    if (req.method !== 'POST') {
      res.status(405).setHeader('Allow', 'POST').end()
      return
    }
    console.log('CONNECTING TO DATABASE')
    const supabase = createApiClient(req, res)
    console.log('DATABASE CONNECTED')
    const body = req.body
    console.log('UPSERTING CUSTOMER')
    let { data, error } = await supabase.rpc('upsert_customer', { p_cust: body })
    console.log('UPSERTING CUSTOMER--- DONE')
    if (error) console.error('error', error)
    res.status(200).json({ error, data })
  } catch (e: any) {
    res.status(500).json({ error: true, message: e.message })
  }
}
