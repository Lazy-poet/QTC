import type { NextApiRequest, NextApiResponse } from 'next'
import createApiClient from '@qtc-repo/common/supabase/api'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') {
      res.status(405).setHeader('Allow', 'POST').end()
      return
    }

    const supabase = createApiClient(req, res)
    const body = req.body
    let { data, error } = await supabase.rpc('upsert_customer', { p_cust: body })
    if (error) console.error('error', error)
    res.status(200).json({ error, data })
  } catch (e: any) {}
}
