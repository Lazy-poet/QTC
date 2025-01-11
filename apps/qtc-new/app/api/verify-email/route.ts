import type { NextApiRequest, NextApiResponse } from 'next'
import { upsertCustomer } from '../upsert-cust/route'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const c = req.nextUrl.searchParams.get('c')
    const { data } = await upsertCustomer(req, { link_code: c, email_verified: true })
    if (data && data.email_verified) {
      return new Response(JSON.stringify({ error: false, message: 'Email verified successfully' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }
    return new Response(JSON.stringify({ error: true, message: 'Email verification failed' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (e: any) {
    return new Response(JSON.stringify({ error: true, message: e.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
