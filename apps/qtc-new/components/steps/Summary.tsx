import { useSystemValues } from '@/contexts/ValueContext'
import { useEffect } from 'react'
import { getElementTop, isObjectFilled, scrollToTop } from '@qtc-repo/common/utils'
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
      step: brand === Brands.QTC ? STEP.NAME : STEP.INIT,
    },
    'Date of birth': {
      step: brand === Brands.QTC ? STEP.DOB : STEP.INIT,
      value: `${day}/${month}/${year}`,
    },
    'NI number': { step: STEP.INSURANCE, value: insurance },

    Phone: {
      value: phone,
      step: brand === Brands.QTC ? STEP.PHONE : STEP.CONTACT,
    },
    Email: {
      value: email,
      step: brand === Brands.QTC ? STEP.EMAIL : STEP.CONTACT,
    },
    Address: {
      value: `${address.split(', ')[0]}, ${postCode}`,
      step: brand === Brands.QTC ? STEP.ADDRESS : STEP.CONTACT,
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

  const saveToLocalStorage = (data: boolean) => {
    localStorage.setItem('summary_confirmed', JSON.stringify(data))
  }
  useEffect(() => {
    if (summaryConfirmed) {
      toast.dismiss(ToastError.SUMMARY_TERMS)
    }
  }, [summaryConfirmed])
  useEffect(() => {
    if (lendersData.firstEvent) return
    if (step === STEP.SUMMARY && !lendersData.selectedLenders.length) {
      setStep(STEP.LENDERS)
      setEditingSummary(true)
      setFirstEvents(f => ({ ...f, refunds: true }))
    }
    //eslint-disable-next-line
  }, [lendersData])

  const onDelete = (id: string) => {
    const [lender, year] = id.split('-')
    refunds[lender] = refunds[lender].filter(({ year: payout_year }) => payout_year?.toString() !== year?.toString())
    if (refunds[lender].length === 0) {
      setPayoutDone(p => ({ ...p, [lender]: false }))
      setLendersData({
        ...lendersData,
        selectedLenders: lendersData.selectedLenders.filter(l => l !== lender),
      })
    }

    setRefunds({ ...refunds })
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
              rows={Object.keys(refunds).reduce(
                (result, key) => {
                  for (const { amount, year, tax_deduction, id } of refunds[key]) {
                    result.push({
                      Lender: key,
                      Payout: `£${amount}`,
                      Year: year,
                      Tax: `£${tax_deduction}`,
                      id: id!,
                    })
                  }
                  return result
                },
                [] as ({ id: string } & Record<string, any>)[]
              )}
              columns={['Lender', 'Year', 'Payout', 'Tax']}
              onEdit={() => {
                setEditingSummary(true)
                setStep(STEP?.REFUNDS)
              }}
              onDelete={(id: string) => onDelete(id)}
              onAdd={() => {
                setEditingSummary(true)
                setStep(STEP.LENDERS)
              }}
            />
          </div>

          <div className="table:hidden">
            <ClaimTable
              rows={Object.keys(refunds).reduce(
                (result, key) => {
                  for (const { year, tax_deduction, id } of refunds[key]) {
                    result.push({
                      Lender: key,
                      Tax: `￡${tax_deduction}`,
                      Year: year,
                      id: id!,
                    })
                  }
                  return result
                },
                [] as ({ id: string } & Record<string, any>)[]
              )}
              columns={['Lender', 'Year', 'Tax']}
              onEdit={() => {
                setEditingSummary(true)
                setStep(STEP.REFUNDS)
              }}
              onDelete={(id: string) => onDelete(id)}
              onAdd={() => {
                setEditingSummary(true)
                setStep(STEP.LENDERS)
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
