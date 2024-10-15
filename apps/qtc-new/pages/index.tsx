import { PageProps, PDFTYPE, STEP } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import { GetServerSidePropsContext } from 'next'
import dynamic from 'next/dynamic'
import Layout from '@/components/Layout'
import { createClient as createServerClient } from '@qtc-repo/common/supabase/server-props'
import { useClaimLogic } from '@/hooks/useClaimLogic'
import { useEffect } from 'react'

const questions = [
  {
    title: 'Why can I claim a tax refund on my PPI payout?',
    body: 'You can claim a tax refund on your PPI payout because the interest paid on the compensation by the lender is subject to income tax. As a result, you are entitled to a tax refund on the interest paid, which is calculated based on the statutory interest rate set by HMRC.',
  },
  {
    title: 'How do I claim my tax refund on my PPI payout?',
    body: 'To claim your tax refund on your PPI payout, you can complete our online form. Our team of experts will handle the entire process, from gathering the necessary information to submitting your claim to HMRC.',
  },
  {
    title: 'Who is eligible to claim a tax refund on their PPI payout?',
    body: 'If you have received a PPI payout within the last five years, you may be eligible to claim a tax refund on the interest paid. However, the specific eligibility criteria can vary based on your individual circumstances. To find out if you are eligible, you can complete our online form or consult with a tax professional.',
  },
  {
    title: 'How much money could I be entitled to?',
    body: 'The amount you could be owed varies based on a number of factors, including the size of your PPI payout and the amount of statutory interest paid. In some cases, customers have been able to claim back thousands of pounds.',
  },
  {
    title: 'Is the process of claiming a tax refund complicated?',
    body: 'Not at all! We make the process as simple and hassle-free as possible. All you need to do is complete our online form, and our team of experts will handle the rest.',
  },
  {
    title: 'How long does the process of claiming a tax refund take?',
    body: 'The amount of time it takes to receive your tax refund can vary, but in most cases, you should expect to receive your refund within a few weeks of submitting your claim to HMRC.',
  },
]
const Spinner = dynamic(() => import('@/components/BackdropSpinner'))

const Faq = dynamic(() => import('@qtc-repo/ui/components/Faq/Faq'), {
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
const HeroSection = dynamic(() => import('@/components/HeroSection'), {
  loading: () => (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
      <Spinner />
    </div>
  ),
})
const TermsModal = dynamic(() => import('@/components/Modals/TermsModal'), {})
const PrivacyModal = dynamic(() => import('@/components/Modals/PrivacyModal'), {})
const R40Modal = dynamic(() => import('@/components/Modals/R40Modal'), {})
const AuthorizeAgentModal = dynamic(() => import('@/components/Modals/648Modal'), {})

export default function Home(props: PageProps) {
  const { showLoadingPage, fileURL } = useSystemValues()

  const { routeLoading } = useClaimLogic()

  return routeLoading ? (
    <div className="flex h-screen w-screen items-center justify-center bg-white text-gray-600 dark:bg-gray-800 dark:text-white ">
      <Spinner />
    </div>
  ) : (
    <Layout>
      <>
        {fileURL === PDFTYPE.TERMS_OF_ENGAGEMENT && <TermsModal />}
        {fileURL === PDFTYPE.PRIVACY_POLICY && <PrivacyModal />}
        {fileURL === PDFTYPE.R40 && <R40Modal />}
        {fileURL === PDFTYPE.AUTHORIZE_AGENT_648 && <AuthorizeAgentModal />}
      </>
      {showLoadingPage && <Loading />}
      <div>
        <HeroSection />
        <Faq questions={questions} />
      </div>
    </Layout>
  )
}

export async function getServerSideProps(context: GetServerSidePropsContext): Promise<{ props: PageProps }> {
  context.res.setHeader('Cache-Control', 'public, s-maxage=10, stale-while-revalidate=59')
  let { c: link_code, qrcode } = context.query

  let data = null as PageProps['data']

  if (link_code) {
    const supabase = createServerClient(context)
    let { data: result } = await supabase.rpc('fetch_customer', { p_unique_link: link_code })
    if (!result) {
      console.error('Invalid link code: ', link_code)
      // result = dummy_data
    }
    if (result?.signatureUrl) {
      link_code = undefined
    } else {
      data = result
    }
  }
  const shouldVerifyEmail = !!link_code && !!data?.link_code && !data.email_verified
  return {
    props: {
      link_code: link_code && data ? (link_code as string) : null,
      data,
      initStep:
        shouldVerifyEmail || qrcode || data?.email_verified
          ? STEP.REFUNDS
          : data?.refunds_breakdown?.length && !data?.birthdate_str
            ? STEP.DOB
            : context.resolvedUrl.startsWith('/claim')
              ? STEP.EMPLOYMENT_STATUS
              : STEP.INIT,
      joinedWithQR: !!qrcode,
      shouldVerifyEmail,
    },
  }
}

// Workaround for issues with function size limit
export const config = {
  unstable_excludeFiles: ['public/**/*', 'node_modules/canvas/**/*'],
}
