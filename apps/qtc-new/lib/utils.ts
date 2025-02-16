import { DBData, Earnings, EmploymentStatus, REFUNDS, STEP } from '@qtc-repo/common/constants'
import { parseDataAsArray, validateEmail, validateRefund, validateRefundWithoutDocs } from '@qtc-repo/common/utils'
import getConfig from 'next/config'
import nextConfig from '../next.config'

const isNino = require('is-national-insurance-number')

export const upsertDetails = async (details: Record<string, any>): Promise<{ data: DBData | null; error: any }> => {
  if (!(details.email || details.link_code)) {
    return { data: null, error: new Error('At least one unique column required') }
  }
  return (
    await fetch('/api/upsert-cust', {
      method: 'POST',
      body: JSON.stringify(details),
      headers: {
        'Content-Type': 'application/json',
      },
    })
  ).json()
}
export const verifyEmail = async (link_code: string): Promise<{ message: string; error: any }> => {
  if (!link_code) {
    return { message: 'Link code required', error: true }
  }
  return (
    await fetch(`/api/verify-email?c=${link_code}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    })
  ).json()
}

export const getInitStepFromServerData = (record: DBData) => {
  let initStep = record.signatureUrl ? STEP.ALL_DONE : STEP.INIT
  const should_proceed = {
    [STEP.INIT]: true,
    [STEP.EMPLOYMENT_STATUS]:
      !!record.employment_status &&
      Object.values(EmploymentStatus).includes(record?.employment_status as EmploymentStatus),
    [STEP.EARNINGS]:
      record.employment_status === EmploymentStatus.UNEMPLOYED ||
      (!!record.earnings?.length &&
        Object.values(Earnings).includes(record?.earnings as Earnings) &&
        record.earnings !== Earnings.MoreThan150000),
    [STEP.CONTACT]:
      record.firstName?.length > 1 &&
      record.lastName?.length > 1 &&
      // disable phone number check
      // record.phone?.length === 11 &&
      // record.phone?.startsWith('07') &&
      !!record.email &&
      validateEmail(record.email),
    [STEP.REFUNDS]:
      record.payoutDone &&
      parseDataAsArray(record.refunds_breakdown)?.every((refund: REFUNDS[number]) => validateRefundWithoutDocs(refund)),
    [STEP.ADDRESS]: !!record.address,
    [STEP.INSURANCE]: !!(record.insurance && isNino(record.insurance?.replace(/-/g, ''))),
    [STEP.SIGNATURE]: !!record.signatureUrl,
    [STEP.DOB]: !!record.birthdate_str,
  } as Record<STEP, any>
  const stepsArr = Object.keys(STEP)
    .filter(v => !isNaN(Number(v)))
    .map(k => +k)
    .sort((a, b) => a - b) as STEP[]
  for (const key of stepsArr) {
    if (key in should_proceed && !should_proceed[key as STEP]) {
      initStep = key
      break
    }
  }
  return initStep
}

export const getDbUserObjFromClerkUser = (user: Record<string, any>) => {
  const email = user.emailAddresses[0]?.emailAddress
  return {
    email,
    ...(user?.firstName && { firstName: user?.firstName }),
    ...(user?.lastName && { lastName: user?.lastName }),
    ...(user?.phoneNumbers[0] && { phone: user?.phoneNumbers[0].phoneNumber }),
  }
}

type ApiProxyPayload = {
  event: string
  payload: Record<string, any>
}

export const RealtimeApiProxy = {
  async send(sessionId: string, payload: ApiProxyPayload) {
    const resp = await (
      await fetch('/api/realtime-proxy', {
        method: 'POST',
        body: JSON.stringify({ sessionId, payload: { ...payload, type: 'broadcast' } }),
        headers: {
          'Content-Type': 'application/json',
        },
      })
    ).json()
    return resp
  },
}

export function getSiteConfig() {
  if (typeof window === 'undefined') {
    // Server-side
    return nextConfig?.publicRuntimeConfig?.site
  } else {
    // Client-side
    return getConfig()?.publicRuntimeConfig?.site
  }
}
