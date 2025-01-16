import { clerkClient, getAuth } from '@clerk/nextjs/server'
import { createClient } from '@qtc-repo/common/supabase/server'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const imagePath = url.searchParams.get('path')
  console.log('image path: ' + imagePath)
  if (!imagePath) {
    return new NextResponse('Invalid image path', { status: 400 })
  }

  try {
    const { getToken, userId } = getAuth(req)
    // const userToken = await getToken({ template: 'supabase' })
    const userToken = url.searchParams.get('token')
    // const user = await (await clerkClient()).users.getUser(userId!)

    if (!userToken) {
      // console.log('user token not found', userId)
      return new NextResponse(JSON.stringify({ message: 'UNAUTHORIZED', error: true }), { status: 401 })
    }

    const supabase = await createClient(userToken)
    // Download the file from private storage
    const { data, error } = await supabase.storage.from('offer-letters').download(imagePath)

    if (error) {
      console.error('Error fetching image:', error)
      return new NextResponse('Not Found', { status: 404 })
    }

    const headers = new Headers()
    headers.set('Content-Type', data.type)
    headers.set('Cache-Control', 'public, max-age=3600')

    return new NextResponse(data, { headers })
  } catch (error) {
    console.error('Error in image API route:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
