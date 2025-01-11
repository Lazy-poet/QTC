'use client'
import { ReactNode, useEffect } from 'react'
import { useServerProps } from '@/contexts/ServerPropsContext'
import { PageProps } from '@qtc-repo/common/constants'

export function ServerPropsInitializer({ initialData, children }: { initialData: PageProps; children: ReactNode }) {
  const { pageProps, setPageProps } = useServerProps()

  useEffect(() => {
    if (pageProps.init) setPageProps(initialData)
  }, [initialData, setPageProps])

  return <>{children}</>
}
