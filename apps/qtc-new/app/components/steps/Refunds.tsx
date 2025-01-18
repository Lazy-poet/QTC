import { useEffect, useState } from 'react'
import { useSystemValues } from '@/contexts/ValueContext'
import TaxDeductionModal from '../Modals/TaxDeductionModal'
import { toast } from 'sonner'
import AddMore from '@qtc-repo/ui/components/AddMore/AddMore'
import dynamic from 'next/dynamic'
import { nanoid } from 'nanoid'
import RefundSection from '../Refunds/RefundSection'
import { normalizeAmount } from '@qtc-repo/common/utils'
import { REFUND_YEARS } from '@qtc-repo/common/constants'
import useDeepCompareEffect from '@/hooks/useDeepCompareEffect'

const Checkbox = dynamic(() => import('@qtc-repo/ui/components/Checkbox/Checkbox'))

const Refunds = () => {
  const { refunds, setRefunds, payoutDone, setPayoutDone, firstEvents, lendersOptions, setLendersOptions } =
    useSystemValues()
  const [showModal, setShowModal] = useState(false)

  useDeepCompareEffect(() => {
    if (refunds.length && refunds.every(refund => refund.lender)) {
      localStorage.setItem('refunds_data', JSON.stringify(refunds))
      //populate the options with previously created custom lender values
      refunds.forEach(refund => {
        if (!lendersOptions.includes(refund.lender)) {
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
          <RefundSection refund={refund} index={index} setShowModal={setShowModal} />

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
      <TaxDeductionModal show={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}

export default Refunds
