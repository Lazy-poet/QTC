import '@qtc-repo/ui/styles/globals.css'
import type { AppProps } from 'next/app'
import { ValueProviderWrapper } from '@/contexts/ValueContext'
import { ThemeProvider } from '@qtc-repo/common/contexts/ThemeContext'
import { useEffect } from 'react'
import getConfig from 'next/config'
import { ClerkProvider } from '@clerk/nextjs'
import PasswordProtectionWrapper from '@/components/PasswordProtectionWrapper'
import { ClaimLogicProvider } from '@/contexts/ClaimLogicContext'
import { RealtimeProvider } from '@/contexts/RealtimeContext'
import dynamic from 'next/dynamic'
import { PageProps } from '@qtc-repo/common/constants'
import AuthProvider from '@/contexts/AuthContext'
const Toaster = dynamic(() => import('sonner').then(mod => mod.Toaster))

export default function App({ Component, pageProps }: AppProps<PageProps>) {
  const { publicRuntimeConfig } = getConfig()

  const { domain } = publicRuntimeConfig.site
  useEffect(() => {
    try {
      if (process.env.NODE_ENV === 'production') {
        document.domain = domain
      }
    } catch {}
  }, [domain])
  return (
    <ClerkProvider afterSignOutUrl={'/?signout=true'}>
      <AuthProvider props={pageProps}>
        <ValueProviderWrapper props={pageProps}>
          <RealtimeProvider>
            <ThemeProvider>
              <PasswordProtectionWrapper>
                <ClaimLogicProvider props={pageProps}>
                  <Component {...pageProps} />
                  <Toaster
                    richColors
                    position="bottom-right"
                    visibleToasts={5}
                    toastOptions={{
                      classNames: {
                        title: 'font-sans text-sm',
                      },
                    }}
                  />
                </ClaimLogicProvider>
              </PasswordProtectionWrapper>
            </ThemeProvider>
          </RealtimeProvider>
        </ValueProviderWrapper>
      </AuthProvider>
    </ClerkProvider>
  )
}
