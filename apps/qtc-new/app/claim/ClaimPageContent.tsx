'use client'
import dynamic from 'next/dynamic'
import { useEffect, useMemo } from 'react'
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import { useSystemValues } from '@/contexts/ValueContext'
import Modals from '../components/Modals'
import { useServerProps } from '@/contexts/ServerPropsContext'
import BackdropSpinner from '../components/BackdropSpinner'
import PageShell from '@qtc-repo/ui/components/Layout/PageShell'
import { Spinner } from 'flowbite-react'
import DebugComponent from '../components/Debug'

const Claim = dynamic(() => import('../components/Claim/Claim'), {
  loading: PageShell,
})
const Loading = dynamic(() => import('../components/Loading'), {
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white  ">
      <Spinner />
    </div>
  ),
})
const ClaimPage = () => {
  const { showLoadingPage, showBackdrop } = useSystemValues()
  const { setStartClaim, routeLoading } = useClaimLogicContext()
  const { pageProps: props } = useServerProps()
  useEffect(() => {
    setStartClaim(true)
  }, [])

  const shouldRenderClaim = useMemo(() => !props.sessionToken && !routeLoading, [props.sessionToken, routeLoading])

  return (
    <>
      {/* dont render claim form if sessionToken is present to avoid page jumps since page would be reloaded */}
      {shouldRenderClaim ? (
        <>
          <Claim />
          <Modals />
          {showLoadingPage && <Loading />}
        </>
      ) : (
        <>
          <PageShell />
        </>
      )}
      {(!shouldRenderClaim || showBackdrop) && <BackdropSpinner />}
      {/* FOR LOGGING CHANGES IN STATE VALUE TO CONSOLE. USE IN DEV MODE ONLY */}
      {/* <DebugComponent /> */}
    </>
  )
}

export default ClaimPage
