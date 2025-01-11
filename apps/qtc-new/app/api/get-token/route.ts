import { NextRequest } from 'next/server'
import { getAuth } from '@clerk/nextjs/server'

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const user_id = url.searchParams.get('sub')
  const { getToken } = getAuth(req)
  const userToken = await getToken({ template: 'supabase' })
  if (userToken) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/claim?qrcode=true' },
    })
  }
  if (!user_id) {
    return new Response(JSON.stringify({ message: 'user_id is required' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
      },
    })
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
    return new Response(null, {
      status: 302,
      headers: { Location: `/claim?sessionToken=${data.token}&qrcode=true` },
    })
    // res.status(200).json({ message: 'Token fetched successfully', error: false, token: data.token })
  } catch (error: any) {
    console.error('Error fetching session', error)
    return new Response(JSON.stringify({ message: error.message, error: true }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
