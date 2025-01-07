'use client'

import { ReactNode } from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import { ValueProviderWrapper } from '@/contexts/ValueContext'
import { ThemeProvider } from '@qtc-repo/common/contexts/ThemeContext'
import PasswordProtectionWrapper from './PasswordProtectionWrapper'
import { RealtimeProvider } from '@/contexts/RealtimeContext'
import AuthProvider from '@/contexts/AuthContext'
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material'
import { font } from '@qtc-repo/common/constants'
import { ServerPropsProvider } from '@/contexts/ServerPropsContext'

type Props = {
  children: ReactNode
}
const muiTheme = createTheme({
  typography: {
    fontFamily: font.style.fontFamily,
  },
})

const ProvidersWrapper = ({ children }: Props) => {
  return (
    <ClerkProvider afterSignOutUrl={'/?signout=true'}>
      <ServerPropsProvider>
        <AuthProvider>
          <ValueProviderWrapper>
            <RealtimeProvider>
              <ThemeProvider>
                <MuiThemeProvider theme={muiTheme}>
                  <PasswordProtectionWrapper>{children}</PasswordProtectionWrapper>
                </MuiThemeProvider>
              </ThemeProvider>
            </RealtimeProvider>
          </ValueProviderWrapper>
        </AuthProvider>
      </ServerPropsProvider>
    </ClerkProvider>
  )
}

export default ProvidersWrapper
