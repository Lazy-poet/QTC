import '@qtc-repo/ui/styles/globals.css'

import { getSiteConfig } from 'lib/utils'
import RootClientWrapper from './components/Wrappers/RootClientWrapper'
import { Metadata, Viewport } from 'next'
import ProvidersWrapper from './components/Wrappers/ProvidersWrapper'
import { Suspense } from 'react'
import BackdropSpinner from './components/BackdropSpinner'
import { ClerkProvider } from '@clerk/nextjs'

export function generateSiteMetadata(pathname: string): Metadata {
  const siteConfig = getSiteConfig()

  return {
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: pathname,
    },
    icons: {
      icon: '/images/favicon120.png',
      apple: [
        { url: '/images/favicon120.png', sizes: '120x120', type: 'image/png' },
        { url: '/images/favicon120.png', sizes: '152x152', type: 'image/png' },
      ],
    },
    openGraph: {
      title: siteConfig.name,
      description: siteConfig.description,
      url: pathname,
      siteName: siteConfig.name,
      images: [
        {
          url: siteConfig.socialPreview,
          width: 1200,
          height: 630,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.name,
      description: siteConfig.description,
      images: [siteConfig.socialPreview],
    },
  }
}

export const viewort: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = generateSiteMetadata('/')

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider afterSignOutUrl={'/?signout=true'}>
      <html lang="en">
        <body suppressHydrationWarning style={{ minHeight: '100vh' }}>
          <Suspense fallback={<BackdropSpinner />}>
            <ProvidersWrapper>
              <RootClientWrapper>{children}</RootClientWrapper>
            </ProvidersWrapper>
          </Suspense>
        </body>
      </html>
    </ClerkProvider>
  )
}
