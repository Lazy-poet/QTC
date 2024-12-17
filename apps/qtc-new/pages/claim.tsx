import { Spinner } from 'flowbite-react'
import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import Layout from '@/components/Layout'
import { PageProps, STEP } from '@qtc-repo/common/constants'
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import { useSystemValues } from '@/contexts/ValueContext'
import Modals from '@/components/Modals'

const Claim = dynamic(() => import('@/components/Claim/Claim'), {
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
      <Spinner />
    </div>
  ),
})
const Loading = dynamic(() => import('@/components/Loading'), {
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white  ">
      <Spinner />
    </div>
  ),
})
const ClaimPage = (props: PageProps) => {
  const { step } = useSystemValues()
  const { showLoadingPage } = useSystemValues()
  const { setStartClaim, routeLoading } = useClaimLogicContext()
  useEffect(() => {
    setStartClaim(true)
  }, [])

  if (step === STEP.INIT) return null
  return (
    <>
      {/* dont render claim form if sessionToken is present to avoid page jumps since page would be reloaded */}
      {!props.sessionToken && !routeLoading ? (
        <Layout>
          <Claim />
          <Modals />
          {showLoadingPage && <Loading />}
        </Layout>
      ) : (
        <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
          <Spinner />
        </div>
      )}
    </>
  )
}

export { getServerSideProps } from '.'

export default ClaimPage
