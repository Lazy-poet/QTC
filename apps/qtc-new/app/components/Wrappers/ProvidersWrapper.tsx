'use client'

import { ReactNode } from 'react'
import { ValueProviderWrapper } from '@/contexts/ValueContext'
import { ThemeProvider } from '@qtc-repo/common/contexts/ThemeContext'
import PasswordProtectionWrapper from './PasswordProtectionWrapper'
import { RealtimeProvider } from '@/contexts/RealtimeContext'
import AuthProvider from '@/contexts/AuthContext'
import { ServerPropsProvider } from '@/contexts/ServerPropsContext'

type Props = {
  children: ReactNode
}

const ProvidersWrapper = ({ children }: Props) => {
  return (
    <ServerPropsProvider>
      <AuthProvider>
        <ValueProviderWrapper>
          <RealtimeProvider>
            <ThemeProvider>
              <PasswordProtectionWrapper>{children}</PasswordProtectionWrapper>
            </ThemeProvider>
          </RealtimeProvider>
        </ValueProviderWrapper>
      </AuthProvider>
    </ServerPropsProvider>
  )
}

export default ProvidersWrapper
