import { getAuth } from '@clerk/nextjs/server'
import { createClient as createApiClient } from '@qtc-repo/common/supabase/server'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const { sessionId, payload } = await req.json()
  if (!sessionId) {
    return new Response(JSON.stringify({ message: 'sessionId is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const { getToken } = getAuth(req)
    // const userToken = await getToken({ template: 'supabase' })
    // if (!userToken) return res.status(401).json({ message: 'UNAUTHORIZED', error: true })
    const supabase = await createApiClient()
    // supabase.realtime.setAuth(userToken)
    await supabase.channel(sessionId).send(payload)
    return new Response(JSON.stringify({ message: 'Message broadcasted successfully', error: false }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error: any) {
    console.error('Error sending broadcast:', error)
    return new Response(JSON.stringify({ message: error.message, error: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
