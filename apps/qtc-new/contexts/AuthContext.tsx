import { useSignIn, useUser } from '@clerk/nextjs'
import { PageProps } from '@qtc-repo/common/constants'
import { useRouter } from 'next/router'
import { createContext, FC, useEffect, useState } from 'react'

export const AuthContext = createContext({})

const AuthProvider: FC<{ children: React.ReactNode; props: PageProps }> = ({ children, props }) => {
  const { signIn, setActive } = useSignIn()
  const [loading, setLoading] = useState(false)
  const { user } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (router.query.signout === 'true') {
      localStorage.clear()
      router.replace('/', undefined, { shallow: true }).then(() => {
        window.location.reload()
      })
    } else {
      if (router.query.emp_stat !== undefined || router.query.earnings !== undefined) {
        const { emp_stat, earnings, ...restQuery } = router.query
        router.replace(
          {
            pathname: router.pathname,
            query: restQuery,
          },
          undefined,
          { shallow: true }
        )
      }
      if (router.query.sessionToken !== undefined) {
        const { sessionToken, ...restQuery } = router.query
        router.replace(
          {
            pathname: router.pathname,
            query: restQuery,
          },
          undefined,
          { shallow: true }
        )
      }
    }
  }, [router])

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
          //   router.replace('/claim')
          window.location.reload()
        } else {
          console.error(JSON.stringify(signInAttempt, null, 2))
        }
      } catch (err) {
        console.error('Error:', JSON.stringify(err, null, 2))
      } finally {
      }
    }

    createSignIn()
  }, [signIn, setActive, props.sessionToken, user])

  const signInToken = props.sessionToken
  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>
}

export default AuthProvider
