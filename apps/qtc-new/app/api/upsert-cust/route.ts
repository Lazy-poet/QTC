import { NextRequest } from 'next/server'
import { upsertCustomer } from '.'

export async function POST(req: NextRequest) {
  try {
    const { data, error } = await upsertCustomer(req, await req.json())
    return new Response(JSON.stringify({ error, data }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  } catch (e: any) {
    return new Response(JSON.stringify({ error: true, message: e.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }
}
