'use client'
import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useSystemValues } from '@/contexts/ValueContext'
import { useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import FontWrapper from '@qtc-repo/ui/components/FontWrapper'
import { STEP } from '@qtc-repo/common/constants'
import Main from '@qtc-repo/ui/components/Layout/Main'

const Toaster = dynamic(() => import('sonner').then(mod => mod.Toaster), {})
const Header = dynamic(() => import('@qtc-repo/ui/components/Layout/Header/Header'), {})
const SmallFooter = dynamic(() => import('@qtc-repo/ui/components/Layout/Footer/SmallFooter'), {})
const Footer = dynamic(() => import('@qtc-repo/ui/components/Layout/Footer/Footer'), {})
export default function RootClientWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const showHeader = pathname === '/'
  const { theme } = useThemeContext()
  const { setStep } = useSystemValues()
  useEffect(() => {
    try {
      if (process.env.NODE_ENV === 'production') {
        document.domain = process.env.NEXT_PUBLIC_SITE_DOMAIN || ''
      }
    } catch {}
    if (showHeader) {
      setStep(STEP.INIT)
    }
  }, [showHeader])

  return (
    <div className="space-between flex min-h-screen flex-col">
      <FontWrapper />
      {showHeader && (
        <>
          {/* <Banner /> */}
          <Header theme={theme} />
        </>
      )}
      <Main>{children}</Main>
      {pathname === '/' && <Footer theme={theme} />}
      {pathname === '/claim' && <SmallFooter />}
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
    </div>
  )
}
