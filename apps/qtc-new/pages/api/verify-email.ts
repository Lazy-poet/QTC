import type { NextApiRequest, NextApiResponse } from 'next'
import { upsertCustomer } from './upsert-cust'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') {
      res.status(405).setHeader('Allow', 'POST').end()
      return
    }
    const { c } = req.query
    const { data } = await upsertCustomer(req, res, { link_code: c, email_verified: true })
    if (data && data.email_verified) {
      return res.status(200).json({ error: false, message: 'Email verified successfully' })
    }
    res.status(400).json({ error: true, message: 'Email verification failed' })
  } catch (e: any) {
    res.status(500).json({ error: true, message: e.message })
  }
}
