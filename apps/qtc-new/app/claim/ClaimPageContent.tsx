'use client'
import { Spinner } from 'flowbite-react'
import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import { STEP } from '@qtc-repo/common/constants'
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import { useSystemValues } from '@/contexts/ValueContext'
import Modals from '../components/Modals'
import { useServerProps } from '@/contexts/ServerPropsContext'

const Claim = dynamic(() => import('../components/Claim/Claim'), {
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
      <Spinner />
    </div>
  ),
})
const Loading = dynamic(() => import('../components/Loading'), {
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white  ">
      <Spinner />
    </div>
  ),
})
const ClaimPage = () => {
  const { step } = useSystemValues()
  const { showLoadingPage } = useSystemValues()
  const { setStartClaim, routeLoading } = useClaimLogicContext()
  const { pageProps: props } = useServerProps()
  useEffect(() => {
    setStartClaim(true)
  }, [])
  if (step === STEP.INIT) return null
  return (
    <>
      {/* dont render claim form if sessionToken is present to avoid page jumps since page would be reloaded */}
      {!props.sessionToken && !routeLoading ? (
        <>
          <Claim />
          <Modals />
          {showLoadingPage && <Loading />}
        </>
      ) : (
        <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
          <Spinner />
        </div>
      )}
    </>
  )
}

export default ClaimPage
