import { createClient } from '@supabase/supabase-js'

export async function GET(request: Request) {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY!)
  const { searchParams } = new URL(request.url)
  const path = searchParams.get('path')

  if (!path) {
    return new Response('Path is required', { status: 400 })
  }

  try {
    const { data, error } = await supabase.storage.from('offer-letters').createSignedUrl(path, 3600)

    if (error) throw error

    return new Response(JSON.stringify({ url: data.signedUrl }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Error generating signed URL:', error)
    return new Response('Error generating signed URL', { status: 500 })
  }
}
