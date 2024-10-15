import { Spinner } from 'flowbite-react'
import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import Layout from '@/components/Layout'
import { useRouter } from 'next/router'
import { PageProps, STEP } from '@qtc-repo/common/constants'
import { useClaimLogic } from '@/hooks/useClaimLogic'
import { useSystemValues } from '@/contexts/ValueContext'

const Claim = dynamic(() => import('@/components/Claim/Claim'), {
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
      <Spinner />
    </div>
  ),
})
const ClaimPage = (props: PageProps) => {
  const { step } = useSystemValues()
  const { setStartClaim, routeLoading } = useClaimLogic()
  useEffect(() => {
    setStartClaim(true)
  }, [])
  if (step === STEP.INIT) return null
  return (
    <>
      {!routeLoading ? (
        <Layout>
          <Claim />
        </Layout>
      ) : (
        <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
          <Spinner />
        </div>
      )}
    </>
  )
}

export { getServerSideProps } from './index'

export default ClaimPage
