import { PageProps, STEP } from '@qtc-repo/common/constants'
import { SharedValue, SharedValueProvider, useSystemValues as useValues } from '@qtc-repo/common/contexts/SharedContext'
import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from 'react'

interface Value {
  emailVerificationSent: boolean
  setEmailVerificationSent: Dispatch<SetStateAction<boolean>>
}

const ValueContext = createContext({} as Value & Partial<SharedValue>)

export const ValueProvider = ({ props, children }: React.PropsWithChildren & { props: PageProps }) => {
  const [emailVerificationSent, setEmailVerificationSent] = useState(false)
  return (
    <ValueContext.Provider value={{ emailVerificationSent, setEmailVerificationSent }}>
      <SharedValueProvider props={props}>{children}</SharedValueProvider>
    </ValueContext.Provider>
  )
}

export const useSystemValues = () => ({
  ...useValues(),
  ...useContext(ValueContext),
})
