import { nanoid } from 'nanoid'
import { NextApiRequest, NextApiResponse } from 'next'
import * as postmark from 'postmark'
import { upsertCustomer } from '../upsert-cust/route'
import { NextRequest } from 'next/server'

const MAX_RETRIES = 3
const RETRY_DELAY = 1000

// Initialize Postmark client
const client = new postmark.ServerClient(process.env.POSTMARK_API_TOKEN || '')

async function sendEmail(email: string, name: string, link: string, retryCount = 0) {
  try {
    const message = {
      From: 'noreply@approvedclaimsgroup.co.uk',
      To: email,
      TemplateId: 37449090,
      TemplateModel: {
        link,
        name,
      },
    }

    return await client.sendEmailWithTemplate(message)
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      console.log(`Retry attempt ${retryCount + 1} for email: ${email}`)
      await new Promise(resolve => {
        setTimeout(resolve, RETRY_DELAY)
      })
      return sendEmail(email, name, link, retryCount + 1)
    }
    throw error
  }
}

export async function POST(req: NextRequest) {
  const { email, name = '' } = await req.json()

  if (!email) {
    return new Response(JSON.stringify({ message: 'Email is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const link_code = nanoid(9)
    const link = `https://${process.env.NEXT_PUBLIC_VERCEL_URL?.replace('https://', '')}/claim?c=${link_code}`
    await sendEmail(email, name, link)
    const { data } = await upsertCustomer(req, { email, link, link_code })
    return new Response(JSON.stringify({ message: 'Confirmation email sent successfully', error: false, data }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error: any) {
    console.error('Error sending email:', error)
    return new Response(JSON.stringify({ message: error.message, error: true }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
