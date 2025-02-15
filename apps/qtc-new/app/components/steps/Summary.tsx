import { useSystemValues } from '@/contexts/ValueContext'
import { useEffect, useRef } from 'react'
import { getElementTop, isObjectFilled, scrollToTop } from '@qtc-repo/common/utils'
import { EmploymentStatus, SectionIds, STEP, ToastError, UserData } from '@qtc-repo/common/constants'
import { toast } from 'sonner'
import UserDetailsTable from '@qtc-repo/ui/components/Tables/UserDetailsTable'
import ClaimTable from '@qtc-repo/ui/components/Tables/ClaimTable'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import Checkbox from '@qtc-repo/ui/components/Checkbox/Checkbox'
import { FileText, AlertCircle } from 'lucide-react'
import { nanoid } from 'nanoid'
import TermsModal from '../Modals/TermsModal'
const isNino = require('is-national-insurance-number')

const USER_DETAILS = (details: UserData) => {
  const { firstName, lastName, address, postCode, day, month, year, insurance, phone, earnings, employment_status } =
    details
  const initial_obj = {
    'Full name': {
      value: `${firstName} ${lastName}`,
      step: STEP.CONTACT,
      error: false,
    },
    'Date of birth': {
      step: STEP.CONTACT,
      value: `${day}/${month}/${year}`,
      error: false,
    },
    'Employment status': {
      step: STEP.EMPLOYMENT_STATUS,
      value: employment_status,
      error: false,
    },
    ...(employment_status !== EmploymentStatus.UNEMPLOYED && {
      Income: {
        step: STEP.EARNINGS,
        value: earnings,
        error: false,
      },
    }),
    'NI number': {
      step: STEP.INSURANCE,
      value:
        insurance && isNino(insurance.replace(/-/g, '')) ? (
          insurance
        ) : (
          <div className="inline-flex items-center gap-2 font-medium text-red-600 dark:text-red-500">
            <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-500" />{' '}
            {insurance ? 'Invalid NIN' : 'NIN missing'}
          </div>
        ),
      error: !insurance,
    },

    Phone: {
      value: phone,
      step: STEP.CONTACT,
      error: false,
    },
    Address: {
      value: `${address.split(', ')[0]}, ${postCode}`,
      step: STEP.ADDRESS,
      error: false,
    },
  }

  return Object.entries(initial_obj).map(entry => ({
    key: entry[0],
    value: entry[1].value,
    step: entry[1].step,
    error: !!entry[1].error,
  }))
}

const Summary = () => {
  const {
    editingSummary,
    setEditingSummary,
    step,
    setStep,
    openPdf,
    brand,
    userData,
    refunds,
    summaryConfirmed,
    setRefunds,
    firstEvents,
    setSummaryConfirmed,
    setPayoutDone,
  } = useSystemValues()

  const scrollToRefundSection = (id: string) => {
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

  const onDelete = (id: string) => {
    setRefunds(refunds.filter(({ id: payout_id }) => payout_id !== id))
  }
  return (
    <div className="grid gap-10">
      <UserDetailsTable
        rows={USER_DETAILS(userData)}
        onEdit={field => {
          setEditingSummary(true)
          setStep(field.step)
        }}
      />
      {isObjectFilled(refunds) && (
        <>
          <div className="hidden table:table">
            <ClaimTable
              rows={refunds.map(({ lender, year, tax_deduction, documents, id }) => ({
                Lender: lender,
                'Offer letters': documents?.length ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-600">
                    <FileText className="h-4 w-4" />
                    <span>{documents?.length} attached</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-full bg-red-200/60 px-2 py-1 text-xs font-medium text-red-600 dark:text-red-500 ">
                    <AlertCircle color="red" className="h-4 w-4" /> files missing
                  </div>
                ),
                Year: year,
                Tax: `£${tax_deduction}`,
                id: id!,
                error: !documents?.length,
              }))}
              columns={['Lender', 'Year', 'Tax', 'Offer letters']}
              onEdit={id => {
                setEditingSummary(true)
                setStep(STEP?.REFUNDS)
                scrollToSection.current = id
              }}
              onDelete={(id: string) => onDelete(id)}
              onAdd={() => {
                setEditingSummary(true)
                setStep(STEP.REFUNDS)
                const newId = nanoid(12)
                setTimeout(() => {
                  setRefunds(r => [
                    ...r,
                    {
                      lender: '',
                      year: '',
                      amount: '',
                      tax_deduction: '',
                      id: newId,
                      firstEvent: {
                        year: true,
                        amount: true,
                        tax_deduction: true,
                        lender: true,
                        documents: true,
                      },
                    },
                  ])
                  setPayoutDone(false)
                  setTimeout(() => {
                    scrollToRefundSection(newId)
                  }, 200)
                }, 500)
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
                <LinkText text={'representative'} asTrigger /> as my nominee to request a recalculation of the entire
                tax year(s) and claim any outstanding rebates. If my claim is successful, a commission of 48% will be
                charged on all rebates. I have read and agree to the {''}
                <span className="text-blue-600 underline dark:text-blue-500">
                  <TermsModal />
                </span>
                . You can cancel this agreement free of charge within the 14 day cooling off period.
              </p>
            </>
          }
        />
      </div>
    </div>
  )
}
export default Summary
