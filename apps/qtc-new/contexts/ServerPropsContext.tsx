import { PageProps, STEP } from '@qtc-repo/common/constants'
import { createContext, useContext, ReactNode, useState, Dispatch, SetStateAction } from 'react'

type ServerProps = {
  pageProps: PageProps // Replace with the actual data type
  setPageProps: Dispatch<SetStateAction<PageProps>>
}

const ServerPropsContext = createContext({} as ServerProps)

export const ServerPropsProvider = ({ children }: { children: ReactNode }) => {
  const [pageProps, setPageProps] = useState<PageProps>({
    data: null,
    initStep: STEP.EMPLOYMENT_STATUS,
    joinedWithQR: false,
    shouldVerifyEmail: false,
    afterSignout: false,
    sessionToken: '',
    sub: '',
    syncStorage: false,
    init: true,
  })

  return <ServerPropsContext.Provider value={{ pageProps, setPageProps }}>{children}</ServerPropsContext.Provider>
}

export const useServerProps = () => {
  const context = useContext(ServerPropsContext)
  if (!context) {
    throw new Error('useServerProps must be used within ServerPropsProvider')
  }
  return context
}
