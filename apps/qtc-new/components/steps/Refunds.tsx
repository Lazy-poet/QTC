import { useEffect, useState } from 'react'
import { useSystemValues } from '@/contexts/ValueContext'
import TaxDeductionModal from '../Modals/TaxDeductionModal'
import { toast } from 'sonner'
import AddMore from '@qtc-repo/ui/components/AddMore/AddMore'
import dynamic from 'next/dynamic'
import { nanoid } from 'nanoid'
import RefundSection from '../Refunds/RefundSection'

const Checkbox = dynamic(() => import('@qtc-repo/ui/components/Checkbox/Checkbox'))

const Refunds = () => {
  const { refunds, setRefunds, payoutDone, setPayoutDone, firstEvents } = useSystemValues()
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (refunds.length && refunds.every(refund => refund.lender)) {
      localStorage.setItem('refunds_data', JSON.stringify(refunds))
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
      if (payoutDone) {
        toast.dismiss(`payout-done-toast`)
      }
      const lender = refund.lender
      if (lender) {
        toast.dismiss(`${refund.id}-refund-lender-toast`)
      }
      if (+refund?.tax_deduction.replace(/,/g, '') > 0) {
        toast.dismiss(`${refund.id}-refund-tax-toast`)
      }
      if (+refund?.amount.replace(/,/g, '') > 0) {
        toast.dismiss(`${refund.id}-refund-amount-toast`)
      }
      if (refund?.year) {
        toast.dismiss(`${refund.id}-refund-year-toast`)
      }
    }
    localStorage.setItem('payout_done', JSON.stringify(payoutDone))
    //eslint-disable-next-line
  }, [refunds, payoutDone])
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
          disabled={payoutDone}
          onClick={() => {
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
