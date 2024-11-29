import { NextApiRequest, NextApiResponse } from 'next'
import { getAuth } from '@clerk/nextjs/server'

export default async function handler(req: NextApiRequest, res: NextApiResponse<object>) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }
  const { getToken } = getAuth(req)
  const userToken = await getToken({ template: 'supabase' })
  if (userToken) return res.redirect(`/claim?qrcode=true`)
  const { sub: user_id } = req.query as { sub: string }
  if (!user_id) {
    return res.status(400).json({ message: 'user_id is required' })
  }

  try {
    const data = await (
      await fetch('https://api.clerk.com/v1/sign_in_tokens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + process.env.CLERK_SECRET_KEY,
        },
        body: JSON.stringify({ user_id }),
      })
    ).json()
    return res.redirect(`/claim?sessionToken=${data.token}&qrcode=true`)
    // res.status(200).json({ message: 'Token fetched successfully', error: false, token: data.token })
  } catch (error: any) {
    console.error('Error fetching session', error)
    res.status(500).json({ message: error.message, error: true })
  }
}
