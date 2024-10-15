import { useSystemValues } from '@/contexts/ValueContext'
import { useEffect, useRef } from 'react'
import { getElementTop, isObjectFilled, scrollToTop, validateRefund } from '@qtc-repo/common/utils'
import { Brands, PDFTYPE, SectionIds, STEP, ToastError, UserData } from '@qtc-repo/common/constants'
import { toast } from 'sonner'
import UserDetailsTable from '@qtc-repo/ui/components/Tables/UserDetailsTable'
import ClaimTable from '@qtc-repo/ui/components/Tables/ClaimTable'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import Checkbox from '@qtc-repo/ui/components/Checkbox/Checkbox'

const USER_DETAILS = (details: UserData, brand: Brands) => {
  const { firstName, lastName, address, postCode, day, month, year, insurance, phone, email } = details
  const initial_obj = {
    'Full name': {
      value: `${firstName} ${lastName}`,
      step: STEP.CONTACT,
    },
    'Date of birth': {
      step: STEP.CONTACT,
      value: `${day}/${month}/${year}`,
    },
    'NI number': { step: STEP.INSURANCE, value: insurance },

    Phone: {
      value: phone,
      step: STEP.CONTACT,
    },
    Address: {
      value: `${address.split(', ')[0]}, ${postCode}`,
      step: STEP.ADDRESS,
    },
  }

  return Object.entries(initial_obj).map(entry => ({
    key: entry[0],
    value: entry[1].value,
    step: entry[1].step,
  }))
}

const Summary = () => {
  const {
    lendersData,
    editingSummary,
    setEditingSummary,
    step,
    setStep,
    openPdf,
    brand,
    userData,
    refunds,
    summaryConfirmed,
    setLendersData,
    setRefunds,
    setPayoutDone,
    setFirstEvents,
    firstEvents,
    setSummaryConfirmed,
  } = useSystemValues()

  const scrollToRefundSection = (id: string) => {
    const elTop = getElementTop(id)
    scrollToTop(getElementTop(id))
  }

  const scrollToSection = useRef('')

  useEffect(() => {
    if (step === STEP.REFUNDS && editingSummary && !!scrollToSection.current) {
      setTimeout(() => {
        scrollToRefundSection(scrollToSection.current)
        scrollToSection.current = ''
      }, 600)
    }
  }, [step, editingSummary])

  const saveToLocalStorage = (data: boolean) => {
    localStorage.setItem('summary_confirmed', JSON.stringify(data))
  }
  useEffect(() => {
    if (summaryConfirmed) {
      toast.dismiss(ToastError.SUMMARY_TERMS)
    }
  }, [summaryConfirmed])

  useEffect(() => {
    if (step === STEP.SUMMARY && !refunds.every(refund => validateRefund(refund))) {
      setStep(STEP.REFUNDS)
    }
  }, [step, refunds])

  const onDelete = (id: string) => {
    setRefunds(refunds.filter(({ id: payout_id }) => payout_id !== id))
  }
  return (
    <div className="grid gap-10">
      <UserDetailsTable
        rows={USER_DETAILS(userData, brand!)}
        onEdit={field => {
          setEditingSummary(true)
          setStep(field.step)
        }}
      />
      {isObjectFilled(refunds) && (
        <>
          <div className="hidden table:table">
            <ClaimTable
              rows={refunds.map(({ lender, amount, year, tax_deduction, id }) => ({
                Lender: lender,
                Payout: `£${amount}`,
                Year: year,
                Tax: `£${tax_deduction}`,
                id: id!,
              }))}
              columns={['Lender', 'Year', 'Payout', 'Tax']}
              onEdit={id => {
                setEditingSummary(true)
                setStep(STEP?.REFUNDS)
                scrollToSection.current = id
              }}
              onDelete={(id: string) => onDelete(id)}
              onAdd={() => {
                setEditingSummary(true)
                setStep(STEP.REFUNDS)
              }}
            />
          </div>

          <div className="table:hidden">
            <ClaimTable
              rows={refunds.map(({ lender, year, tax_deduction, id }) => ({
                Lender: lender,
                Tax: `￡${tax_deduction}`,
                Year: year,
                id: id!,
              }))}
              columns={['Lender', 'Year', 'Tax']}
              onEdit={id => {
                setEditingSummary(true)
                setStep(STEP.REFUNDS)
                scrollToSection.current = id
              }}
              onDelete={(id: string) => onDelete(id)}
              onAdd={() => {
                setEditingSummary(true)
                setStep(STEP.REFUNDS)
              }}
            />
          </div>
        </>
      )}

      <div className="flex flex-col items-start gap-3 text-sm" id={SectionIds.SUMMARY_CONFIRM}>
        <Checkbox
          id="consent-radio-1"
          error={!firstEvents.summary && !summaryConfirmed}
          checked={summaryConfirmed}
          onChange={checked => {
            setSummaryConfirmed(checked)
            saveToLocalStorage(checked)
            if (checked) {
              scrollToTop(getElementTop('btnNext-' + step))
            }
          }}
          label={
            <>
              <p className={'text-sm font-medium'}>
                The information I&apos;ve provided is true and complete to the best of my knowledge. I understand I can
                submit my claim directly to HMRC for free, but I choose to authorise Quick Tax Claims Limited or its{' '}
                <LinkText text={'representative'} /> as my nominee to request a recalculation of the entire tax year(s)
                and claim any outstanding rebates. If my claim is successful, a commission of 48% will be charged on all
                rebates. I have read and agree to the{' '}
                <LinkText text={'Terms of Engagement'} onClick={() => openPdf(PDFTYPE.TERMS_OF_ENGAGEMENT)} />. You can
                cancel this agreement free of charge within the 14 day cooling off period.
              </p>
            </>
          }
        />
      </div>
    </div>
  )
}
export default Summary
