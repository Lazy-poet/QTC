'use server'
import { createClient as createServerClient } from '@qtc-repo/common/supabase/server-props'
import { auth, clerkClient } from '@clerk/nextjs/server'
import { PageProps, STEP } from '@qtc-repo/common/constants'
import { getInitStepFromServerData } from 'lib/utils'

export async function getPageProps(searchParams: { [key: string]: any }, pathname: string = '/'): Promise<PageProps> {
  let { qrcode, signout, emp_stat, earnings, sub = '', sessionToken = '' } = searchParams

  let data: PageProps['data'] = null
  const { userId, getToken } = await auth()
  let qualifiers: Record<string, any> = {}
  let syncStorage = false
  let userFound = false
  if (userId) {
    if (emp_stat || earnings) {
      qualifiers.employment_status = decodeURIComponent(emp_stat as string) || null
      qualifiers.earnings = decodeURIComponent(earnings as string) || null
    }

    try {
      const user = await (await clerkClient()).users.getUser(userId)
      const token = await getToken({ template: 'supabase' })

      if (token && user) {
        userFound = true
        const supabase = await createServerClient(token)

        const { data: result, error } = await supabase
          .from(process.env.NEXT_PUBLIC_TABLE_NAME!)
          .upsert(
            { email: user.emailAddresses[0].emailAddress, ...qualifiers },
            {
              onConflict: 'email',
              ignoreDuplicates: false,
            }
          )
          .select()
          .limit(1)

        if (result && result[0]) {
          syncStorage = result[0].employment_status === null
          data = { ...result[0] }
        } else {
          console.log('no data found')
        }

        if (error) {
          console.log('error found', error)
        }
      }
    } catch (e) {
      console.error('Error: ', e)
    }
  } else {
    console.log('unauthenticated user')
  }
  const initStep =
    qrcode && userFound
      ? STEP.REFUNDS
      : data
        ? getInitStepFromServerData(data)
        : pathname.startsWith('/claim')
          ? STEP.EMPLOYMENT_STATUS
          : STEP.INIT
  return {
    data,
    syncStorage,
    initStep,
    joinedWithQR: !!qrcode,
    shouldVerifyEmail: false,
    afterSignout: signout === 'true',
    sessionToken,
    sub,
    init: false,
  }
}
