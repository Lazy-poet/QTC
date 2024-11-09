import { useAuth, useSession } from '@clerk/nextjs'
import { useEffect, useState } from 'react'
import { createClient } from '@qtc-repo/common/supabase/component'

const useSupabaseClerkClient = () => {
  const { getToken, isLoaded } = useAuth()
  const { session } = useSession()
  const [supabaseClient, setSupabaseClient] = useState<ReturnType<typeof createClient>>()

  useEffect(() => {
    const initializeSupabaseClient = async () => {
      const clerkToken = await getToken({ template: 'supabase' })
      if (!clerkToken) return // Exit if no token is available

      const client = createClient({
        global: {
          fetch: async (url, options = {}) => {
            const headers = new Headers(options.headers)
            headers.set('Authorization', `Bearer ${clerkToken}`)

            return fetch(url, { ...options, headers })
          },
        },
      })

      setSupabaseClient(client)
      console.log('Supabase client initialized')
    }

    if (isLoaded && session) initializeSupabaseClient()
  }, [isLoaded, session, getToken])
  return supabaseClient
}

export default useSupabaseClerkClient
