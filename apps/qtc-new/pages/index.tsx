import { DBData, PageProps, PDFTYPE, STEP } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import { GetServerSidePropsContext } from 'next'
import dynamic from 'next/dynamic'
import Layout from '@/components/Layout'
import { createClient as createServerClient } from '@qtc-repo/common/supabase/server-props'
import { getDbUserObjFromClerkUser, getInitStepFromServerData } from 'lib/utils'
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import { SignIn, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { buildClerkProps, getAuth, clerkClient } from '@clerk/nextjs/server'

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
  const router = useRouter()
  const { routeLoading } = useClaimLogicContext()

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
  let {
    c: link_code,
    qrcode,
    signout,
    emp_stat,
    earnings,
    sub = '',
    sessionToken = '',
  } = context.query as Record<string, any>

  let data = null as PageProps['data']
  const { userId, getToken } = getAuth(context.req)
  let qualifiers = {} as Record<string, any>
  if (userId) {
    if (emp_stat || earnings) {
      qualifiers.employment_status = decodeURIComponent(emp_stat as string) || null
      qualifiers.earnings = decodeURIComponent(earnings as string) || null
    }
    try {
      const user = await (await clerkClient()).users.getUser(userId)

      const token = await getToken({ template: 'supabase' })
      if (token && user) {
        const supabase = createServerClient(context, token)
        const { data: result, error } = (await supabase
          .from(process.env.NEXT_PUBLIC_TABLE_NAME!)
          .upsert(
            { email: user.emailAddresses[0].emailAddress, ...qualifiers },
            {
              onConflict: 'email',
              ignoreDuplicates: false,
            }
          )
          .select()
          .limit(1)) as { data: DBData[]; error: any }

        console.log('result is', result)
        if (!result[0]) {
          console.log('no data found')
        }
        if (error) {
          console.log('error found', error)
        }
        if (result[0]?.signatureUrl) {
          link_code = undefined
        } else {
          data = { ...result[0], ...getDbUserObjFromClerkUser(user) }
        }
      }
    } catch (e) {
      console.error('Error: ', e)
    }
  } else {
    console.log('unauthenticated userr')
  }

  return {
    props: {
      ...buildClerkProps(context.req),
      link_code: link_code && data ? (link_code as string) : null,
      data,
      initStep: qrcode
        ? STEP.REFUNDS
        : data
          ? getInitStepFromServerData(data)
          : context.resolvedUrl.startsWith('/claim')
            ? STEP.EMPLOYMENT_STATUS
            : STEP.INIT,
      joinedWithQR: !!qrcode,
      shouldVerifyEmail: false,
      afterSignout: signout === 'true',
      sessionToken,
      sub,
    },
  }
}
// Workaround for issues with function size limit
export const config = {
  unstable_excludeFiles: ['public/**/*', 'node_modules/canvas/**/*'],
}
