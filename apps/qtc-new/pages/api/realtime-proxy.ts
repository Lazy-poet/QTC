import { NextApiRequest, NextApiResponse } from 'next'
import { getAuth } from '@clerk/nextjs/server'
import createApiClient from '@qtc-repo/common/supabase/api'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ error?: boolean; message: string; data?: Record<string, any> }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  const { sessionId, payload } = req.body
  if (!sessionId) {
    return res.status(400).json({ message: 'sessionId is required' })
  }

  try {
    const { getToken } = getAuth(req)
    // const userToken = await getToken({ template: 'supabase' })
    // if (!userToken) return res.status(401).json({ message: 'UNAUTHORIZED', error: true })
    const supabase = createApiClient(req, res)
    // supabase.realtime.setAuth(userToken)
    await supabase.channel(sessionId).send(payload)
    res.status(200).json({ message: 'Message broadcasted successfully', error: false })
  } catch (error: any) {
    console.error('Error sending broadcast:', error)
    res.status(500).json({ message: error.message, error: true })
  }
}
