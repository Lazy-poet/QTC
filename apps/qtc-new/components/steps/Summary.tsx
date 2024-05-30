import { useSystemValues } from '@/contexts/ValueContext'
import { useEffect } from 'react'
import Utils from '@qtc-repo/common/utils'
import { Brands, PDFTYPE, SectionIds, STEP, ToastError, UserData } from '@qtc-repo/common/constants'
import { toast } from 'sonner'
import DropdownMenu from '@qtc-repo/ui/components/Dropdown/Dropdown'
import Checkbox from '@qtc-repo/ui/components/Checkbox/Checkbox'
import UserDetailsTable from '@qtc-repo/ui/components/Tables/UserDetailsTable'
import ClaimTable from '@qtc-repo/ui/components/Tables/ClaimTable'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'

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
    firstEvents,
    summaryConfirmed,
    setSummaryConfirmed,
    tableMenuPosition,
    setLendersData,
    setRefunds,
    setPayoutDone,
    setFirstEvents,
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
    <div className="grid gap-5">
      <UserDetailsTable
        rows={USER_DETAILS(userData, brand!)}
        onEdit={field => {
          setEditingSummary(true)
          setStep(field.step)
        }}
      />
      {Utils.isObjectFilled(refunds) && (
        <>
          <div className="hidden table:table">
            <ClaimTable
              rows={Object.keys(refunds).reduce(
                (result, key) => {
                  for (const { amount, year, tax_deduction, id } of refunds[key]) {
                    result.push({
                      Lender: key,
                      Payout: amount,
                      Year: year,
                      Tax: tax_deduction,
                      id,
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
            />
          </div>

          <div className="table:hidden">
            <ClaimTable
              rows={Object.keys(refunds).reduce(
                (result, key) => {
                  for (const { amount, year, tax_deduction, id } of refunds[key]) {
                    result.push({
                      Lender: key,
                      'Tax deduction': `${year}, ￡${tax_deduction}`,
                      id,
                    })
                  }
                  return result
                },
                [] as ({ id: string } & Record<string, any>)[]
              )}
              columns={['Lender', 'Tax deduction']}
              onEdit={() => {
                setEditingSummary(true)
                setStep(STEP?.REFUNDS)
              }}
              onDelete={(id: string) => onDelete(id)}
            />
          </div>
        </>
      )}
      <div className="mt-1 flex flex-col items-start gap-3 text-sm" id={SectionIds.SUMMARY_CONFIRM}>
        <p className={'text-sm font-medium'}>
          The information I&apos;ve provided is true and complete to the best of my knowledge. I appoint the Company or
          its <LinkText text={'representative'} onClick={() => {}} /> as my nominee and request HMRC to recalculate the
          entire tax year(s). I understand that if my claim is successful, a commission of 48% will be charged on all
          rebates. I have read and agree to the{' '}
          <LinkText text={'Terms of Engagement'} onClick={() => openPdf(PDFTYPE.TERMS_OF_ENGAGEMENT)} />
        </p>
      </div>
    </div>
  )
}
export default Summary
