import { useSystemValues } from './contexts/SharedContext'
import Callout from '@qtc-repo/ui/components/Callout/Callout'
import PdfDownload from '@qtc-repo/ui/components/PdfDownload/PdfDownload'
import { PDFTYPE, STEP } from './constants'

export const getTitle = (step: STEP, name?: string) => {
  switch (step) {
    case STEP.EARNINGS:
      return 'Your income'
    case STEP.LENDERS:
      return 'Your lenders'
    case STEP.REFUNDS:
      return 'Your PPI refund(s)'
    case STEP.CONTACT:
    case STEP.NAME:
    case STEP.DOB:
    case STEP.EMAIL:
    case STEP.PHONE:
      return `Great News${name && name?.length > 1 ? ', ' + name : ''}!`
    case STEP.ADDRESS:
      return 'Home Address'
    case STEP.INSURANCE:
      return 'Confirm your identity'
    case STEP.UPLOAD_DOCUMENTS:
      return 'Now, upload photos of your service history documents.'
    case STEP.SUMMARY:
      return 'Summary'
    case STEP.SIGNATURE:
      return 'Your signature'
    case STEP.ALL_DONE:
      return <span className="block leading-10">Thank you, {name}!</span>
  }
  return ''
}

const AllDone = () => {
  const { refunds } = useSystemValues()
  let GBP = new Intl.NumberFormat('en-GB', {
    currency: 'GBP',
  })
  const deduction_value = GBP.format(
    Math.round(
      Object.keys(refunds).reduce((total, item) => {
        return (
          total +
          0.52 *
            +refunds[item].reduce(
              (totalDeduction, refund) => totalDeduction + +refund.tax_deduction.replace(/,/g, ''),
              0
            )
        )
      }, 0)
    )
  )

  return (
    <>
      <span className="mt-5 block text-lg text-green-500 sm:text-xl">
        <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-600 p-1">
          <svg
            className="h-3.5 w-3.5 text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 16 12"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5.917 5.724 10.5 15 1.5"
            />
          </svg>
        </span>
        We have received your claim information and will start processing it soon.
      </span>

      <Callout
        content={
          <>
            <p className="py-1 text-base ">Your refund could be</p>
            <h2 className="py-2.5 text-[40px] font-semibold leading-10 ">
              <span className="-mt-2 text-2xl">£</span>
              {deduction_value}
            </h2>
          </>
        }
      />
      <h2 className="my-4 block text-4xl text-gray-900 dark:text-white">
        <strong>What happens next?</strong>
      </h2>
      <p className={'text-base sm:text-lg'}>
        You will receive further updates about your claim through the contact details you have shared with us. All you
        have to do is sit back, relax, and wait until then.
      </p>
      <PdfDownload filename={'Terms of Engagement'} href={'/Terms%20of%20Engagement.pdf'} pages={2} size={'89 KB'} />
    </>
  )
}
export const getSubtitle = (step: STEP, onClick: any) => {
  switch (step) {
    case STEP.EARNINGS: 
    return 'Tell us about your income when you received your PPI refund(s)'
    case STEP.LENDERS: 
    return 'Tell us who issued your PPI refund(s)'
    case STEP.REFUNDS: 
    return 'Select the year for each refund, then enter the total amount and tax deducted'
    case STEP.CONTACT: 
    return <span>
      <span className={'highlight text-gray-50 dark:text-indigo-300 '}> You&apos;re eligible</span>. Start your claim by
      providing your details below
    </span>

    case STEP.NAME: 
    return <span>You qualify for our service. To initiate your claim, please provide your details below</span>
    case STEP.DOB: 
    return <span>You qualify for our service. To initiate your claim, please provide your details below</span>
    case STEP.EMAIL: 
    return <span>
      You qualify for our service. To initiate your claim, please provide your details below
    </span>
    case STEP.PHONE: 
    return <span>
      You qualify for our service. To initiate your claim, please provide your details below
    </span>
    case STEP.ADDRESS: 
    return 'Please enter your current address'
    case STEP.INSURANCE: 
    return <span>Enter your National Insurance (NI) number to verify your identity</span>
    case STEP.UPLOAD_DOCUMENTS: 
    return <span>Please provide your documents below</span>
    case STEP.SUMMARY: 
    return <span>Please review your details below and provide your consent to submit your claim to HMRC</span>
    case STEP.SIGNATURE: 
    return <span>
      Your signature will be applied to an{' '}
      <span className="cursor-pointer font-bold underline" onClick={() => onClick(PDFTYPE.R40)}>
        R40
      </span>{' '}
      and{' '}
      <span className="cursor-pointer font-bold underline" onClick={() => onClick(PDFTYPE.AUTHORIZE_AGENT_648)}>
        64-8
      </span>{' '}
      form and used to submit your claim to HMRC.
    </span>
    case STEP.ALL_DONE: 
    return <div key="what-happens-next" className="block">
      <AllDone />
    </div>
}
}

export const CONFIRMS = [
  'I understand that the information I have provided will be shared with HMRC and confirm that this is true and accurate',
  'I have read the tax claim documents, agree to the terms of service and understand that the information I have provided and my signature will be used to populate a claim form(s) to be sent to HMRC',
  'I understand that the tax agent as named in the terms of service will be assigned as my nominee to enable them to submit tax refund claims to HMRC on my behalf and re-claim any overpaid tax',
]

export const ERRORS = [
  'Even a single online / zoom meeting entitles you to claim the full allowance',
  'Each household member can make a claim',
  'No receipts are required',
  'Includes house shares',
]

export const SIDE_INFO = [
  'Your Income',
  'Your Lenders',
  'Your PPI Refunds',
  'Your Contact',
  'Your (NI) number',
  'Your Signature',
  'Thank you',
]

export const NEXT_BUTTON_TEXTS = [
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Continue',
  'Submit',
]

export const QTC_NEXT_BUTTON_TIMERS = [
  '52 seconds remaining...',
  '47 seconds remaining...',
  '40 seconds remaining...',
  '',
  '34 seconds remaining...',
  '30 seconds remaining...',
  '26 seconds remaining...',
  '22 seconds remaining...',
  '17 seconds remaining...',
  '13 seconds remaining...',
  '8 seconds remaining...',
  '4 seconds remaining...',
  '0 seconds remaining...',
]
export const QTC_PERCENTS = [14, 21, 43, '', 50, 57, 64, 71, 79, 86, 90, 93, 100]

export const ACG_NEXT_BUTTON_TIMERS = [
  '48 seconds remaining...',
  '40 seconds remaining...',
  '36 seconds remaining...',
  '30 seconds remaining...',
  '',
  '',
  '',
  '',
  '24 seconds remaining...',
  '12 seconds remaining...',
  '8 seconds remaining...',
  '4 seconds remaining...',
  '0 seconds remaining...',
]
export const ACG_PERCENTS = [20, 33, 40, 60, '', '', '', '', 80, 87, 90, 93, 100]

export const NEXT_BUTTON_HELPERS = (step: any, _onClick: any) => {
  const nextButtonHelpers = ['', '', '', '', '', '', '']
  return nextButtonHelpers[step]
}
