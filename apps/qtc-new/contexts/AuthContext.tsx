'use client'
import { useSignIn, useUser } from '@clerk/nextjs'
import { useSearchParams, usePathname, useRouter } from 'next/navigation'

import { createContext, FC, useEffect, useRef } from 'react'
import { useServerProps } from './ServerPropsContext'

export const AuthContext = createContext({})

const AuthProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const { signIn, setActive } = useSignIn()
  const { user } = useUser()
  const searchParams = useSearchParams()
  const { pageProps } = useServerProps()
  const pathname = usePathname()!
  const router = useRouter()
  const hasSignedOut = useRef(false)
  const signInToken = pageProps.sessionToken
  useEffect(() => {
    if (!searchParams) return
    if (searchParams.get('signout') === 'true' && !hasSignedOut.current) {
      localStorage.clear()
      hasSignedOut.current = true
      router.replace('/?signout=complete')
    } else if (searchParams.get('signout') === 'complete' && hasSignedOut.current) {
      window.location.href = '/'
    } else {
      const params = new URLSearchParams(searchParams.toString())
      let shouldUpdate = false

      if (params.has('emp_stat') || params.has('earnings')) {
        params.delete('emp_stat')
        params.delete('earnings')
        shouldUpdate = true
      }

      if (params.has('sessionToken')) {
        if (!signIn || !setActive || !signInToken) return
        params.delete('sessionToken')
        shouldUpdate = true
      }

      if (shouldUpdate) {
        const newQuery = params.toString()
        const newPath = newQuery ? `${pathname}?${newQuery}` : pathname
        router.replace(newPath)
      }
    }
  }, [searchParams, pathname, router, signIn, !setActive, signInToken])

  useEffect(() => {
    if (!signIn || !setActive || !signInToken || user) {
      return
    }

    const createSignIn = async () => {
      try {
        const signInAttempt = await signIn.create({
          strategy: 'ticket',
          ticket: signInToken as string,
        })

        if (signInAttempt.status === 'complete') {
          setActive({
            session: signInAttempt.createdSessionId,
          })
          console.log('SUCCESSFUL SIGNIN ATTEMPT')
          setTimeout(() => window.location.reload(), 0)
        } else {
          console.error(JSON.stringify(signInAttempt, null, 2))
        }
      } catch (err) {
        console.error('Error:', JSON.stringify(err, null, 2))
      } finally {
      }
    }

    createSignIn()
  }, [signIn, setActive, pageProps.sessionToken, user])

  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>
}

export default AuthProvider
