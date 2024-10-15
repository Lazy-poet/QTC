import { createJWTToken } from '@qtc-repo/common/utils'
import { link } from 'node:fs'
import { upsertDetails } from 'lib/utils'
import { nanoid } from 'nanoid'
import { NextApiRequest, NextApiResponse } from 'next'
import * as postmark from 'postmark'
import { upsertCustomer } from './upsert-cust'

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
    //TODO: shorten token link
    throw error
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ error?: boolean; message: string; data?: Record<string, any> }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  const { email, name = '' } = req.body

  if (!email) {
    return res.status(400).json({ message: 'Email is required' })
  }

  try {
    const link_code = nanoid(9)
    const link = `${process.env.NEXT_PUBLIC_VERCEL_URL || 'https://quicktaxclaims.co.uk'}/claim?c=${link_code}`
    await sendEmail(email, name, link)
    await upsertCustomer(req, res, { email, link, link_code })
    res.status(200).json({ message: 'Confirmation email sent successfully', error: false, data: { link_code } })
  } catch (error: any) {
    console.error('Error sending email:', error)
    res.status(500).json({ message: error.message, error: true })
  }
}
