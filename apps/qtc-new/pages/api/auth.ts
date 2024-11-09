import type { NextApiRequest, NextApiResponse } from 'next'
import { getAuth } from '@clerk/nextjs/server'
import createApiClient from '@qtc-repo/common/supabase/api'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { userId } = getAuth(req)
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  const supabase = createApiClient(req, res)
  const { data, error } = await supabase.from(process.env.NEXT_PUBLIC_TABLE_NAME!).select().match({ user_id: userId })
  console.log('data is', data, 'error is', error)
  res.status(200).json({ data, error })
}
