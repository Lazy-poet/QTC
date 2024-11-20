import { useAuth, useSession } from '@clerk/nextjs'
import { useEffect, useState } from 'react'
import SupabaseClerkClient from '../lib/supabaseClerkClient'

const useSupabaseClerkClient = () => {
  const { getToken } = useAuth()
  const { session } = useSession()
  const [client, setClient] = useState<SupabaseClerkClient | null>(null)

  useEffect(() => {
    if (getToken && session) {
      const supabaseClerkClient = new SupabaseClerkClient(getToken, session)
      setClient(supabaseClerkClient)
    }
  }, [getToken, session])
  return client
}

export default useSupabaseClerkClient
