import { useEffect } from 'react'
import { useSystemValues } from '@/contexts/ValueContext'
import { toast } from 'sonner'
import AddMore from '@qtc-repo/ui/components/AddMore/AddMore'
import dynamic from 'next/dynamic'
import { nanoid } from 'nanoid'
import RefundSection from '../Refunds/RefundSection'
import { normalizeAmount } from '@qtc-repo/common/utils'
import { REFUND_YEARS } from '@qtc-repo/common/constants'
import useDeepCompareEffect from '@/hooks/useDeepCompareEffect'
import NotWorkingModal from '@qtc-repo/ui/components/FileUploader/NotWorkingModal'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import QrCode from '@qtc-repo/ui/components/QrCode/QrCode'
const Checkbox = dynamic(() => import('@qtc-repo/ui/components/Checkbox/Checkbox'))

const Refunds = () => {
  const { refunds, setRefunds, payoutDone, setPayoutDone, firstEvents, lendersOptions, setLendersOptions } =
    useSystemValues()
  const { QRLink } = useClaimLogicContext()

  useDeepCompareEffect(() => {
    if (refunds.length) {
      localStorage.setItem('refunds_data', JSON.stringify(refunds))
      //populate the options with previously created custom lender values
      refunds.forEach(refund => {
        if (refund.lender && !lendersOptions.includes(refund.lender)) {
          lendersOptions.push(refund.lender)
        }
      })
      setLendersOptions([...lendersOptions])
    } else if (!refunds.length) {
      setRefunds([
        {
          lender: '',
          year: '',
          amount: '',
          tax_deduction: '',
          id: nanoid(12),
          firstEvent: {
            year: true,
            amount: true,
            tax_deduction: true,
            lender: true,
          },
        },
      ])
    }
  }, [refunds])

  useEffect(() => {
    for (const refund of refunds) {
      const lender = refund.lender
      if (lender) {
        toast.dismiss(`${refund.id}-refund-lender-toast`)
      }
      if (+normalizeAmount(refund?.tax_deduction) > 0) {
        toast.dismiss(`${refund.id}-refund-tax-toast`)
      }
      if (+normalizeAmount(refund?.amount) > 0) {
        toast.dismiss(`${refund.id}-refund-amount-toast`)
      }
      if (refund?.year && REFUND_YEARS.includes(refund.year)) {
        toast.dismiss(`${refund.id}-refund-year-toast`)
      }

      if (refund.documents?.length) {
        toast.dismiss(`${lender}-refund-documents-toast`)
      }
    }
    //eslint-disable-next-line
  }, [refunds])
  return (
    <div className="grid gap-5">
      {refunds.map((refund, index) => (
        <div key={refund.id} className={'flex flex-col gap-5'}>
          <RefundSection refund={refund} index={index} />

          <div className={'my-5 border-b-2 border-dashed border-gray-200 dark:border-gray-700'} />
        </div>
      ))}
      <div className={'w-fit'}>
        <AddMore
          label={<>Add another</>}
          onClick={() => {
            setPayoutDone(false)
            setRefunds(r => [
              ...r,
              {
                lender: '',
                year: '',
                amount: '',
                tax_deduction: '',
                id: nanoid(12),
                firstEvent: {
                  year: true,
                  amount: true,
                  tax_deduction: true,
                  lender: true,
                  documents: true,
                },
              },
            ])
          }}
        />
      </div>
      <Checkbox
        id={`payout-done`}
        error={!firstEvents.refunds && !payoutDone}
        checked={payoutDone}
        onChange={checked => {
          setPayoutDone(checked)
        }}
        label={<span className="text-base">I did not receive another refund</span>}
      />
      <div className="mt-5 hidden flex-col gap-6 lg:flex ">
        <div className="flex flex-col rounded-lg border border-gray-200 bg-gray-50 p-5 shadow dark:border-gray-700 dark:bg-gray-700">
          <span className="mb-3 block text-base text-green-500 sm:text-lg">
            <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-600 p-1">
              <svg
                className="h-3 w-3 text-white"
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
            Your claim details have been saved!
          </span>
          <div className="flex flex-col lg:flex-row">
            <div className="mr-10 flex flex-col leading-normal">
              <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Continue on your phone
              </h5>
              <div className="mb-3 text-lg font-normal text-gray-700 dark:text-gray-400 lg:mb-0">
                For a fast and easy way to take the best photos scan the QR code. Your claim will automatically resume
                on your phone.{' '}
                <span className="mt-2 block font-bold">
                  <NotWorkingModal QRLink={QRLink} trigger={<LinkText text={'Not working?'} asTrigger />} />
                </span>
              </div>
            </div>
            <QrCode value={QRLink} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Refunds
