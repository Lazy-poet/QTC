'use client'
import { PageProps, STEP } from '@qtc-repo/common/constants'
import { SharedValue, SharedValueProvider, useSystemValues as useValues } from '@qtc-repo/common/contexts/SharedContext'
import { createContext, Dispatch, SetStateAction, useCallback, useContext, useEffect, useState } from 'react'
import { useServerProps } from './ServerPropsContext'

interface Value {
  emailVerificationSent: boolean
  setEmailVerificationSent: Dispatch<SetStateAction<boolean>>
  sendConfirmationEmail: () => Promise<boolean | undefined>
}

const ValueContext = createContext({} as Value & SharedValue)

const ValueProvider = ({ props, children }: React.PropsWithChildren & { props: PageProps }) => {
  const [emailVerificationSent, setEmailVerificationSent] = useState(false)
  const values = useValues()
  const { userData, setLinkCode } = values
  const email = userData.email

  const sendConfirmationEmail = useCallback(async () => {
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name: userData.firstName }),
      })

      if (!response.ok) {
        return false
      }
      const { data } = await response.json()
      if (data?.link_code) {
        setLinkCode(data.link_code)
      }
      setEmailVerificationSent(true)
      return true
    } catch (error) {
      console.error('Error:', error)
    }
  }, [email])
  return (
    <ValueContext.Provider
      value={{ ...values, emailVerificationSent, setEmailVerificationSent, sendConfirmationEmail }}
    >
      {children}
    </ValueContext.Provider>
  )
}

export const ValueProviderWrapper = ({ children }: React.PropsWithChildren) => {
  const { pageProps } = useServerProps()
  return (
    <SharedValueProvider props={pageProps}>
      <ValueProvider props={pageProps}>{children}</ValueProvider>
    </SharedValueProvider>
  )
}

export const useSystemValues = () => ({
  ...useContext(ValueContext),
})
