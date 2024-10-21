import { FC, ReactNode, useEffect, useRef, useState } from 'react'
import Title from '../Title'
import { useSystemValues } from '@/contexts/ValueContext'
import {
  Brands,
  DBData,
  EmploymentStatus,
  FieldValidation,
  STEP,
  ToastError,
  UserData,
} from '@qtc-repo/common/constants'
import { getNextButtonLabels, getNextButtonTimers, NEXT_BUTTON_HELPERS } from '@qtc-repo/common/doms'
import NextButton from '@qtc-repo/ui/components/Button/NextButton'
import {
  formatUserDetails,
  getObjectDifference,
  hasObjectValueChanged,
  normalizeAmount,
  toast,
} from '@qtc-repo/common/utils'
import { isValid } from 'postcode'
import dynamic from 'next/dynamic'
import { upsertDetails } from '../../lib/utils'
import { useRealtimeContext } from '@/contexts/RealtimeContext'
type Props = {
  children: React.ReactNode
  step: STEP
}
const TempDetails = dynamic(() => import('@/components/TempDetails'), {})

const ClaimStep = ({ children, step }: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const {
    openPdf,
    step: currStep,
    linkCode,
    setLinkCode,
    dbData,
    setDbData,
    userEmail,
    setUserEmail,
    userIp,
    firstEvents,
    setFirstEvents,
    userData,
    setUserData,
    setStep,
    catchError,
    setShowLoadingPage,
    utmParams,
    device,
    useManualAddr,
    manualAddr,
    setSelectedAddress,
    getNextStep,
    setCurrentStepHeight,
    emailValidation,
    setStepLoading,
    refunds,
    setRefunds,
    brand,
    detailsChecked,
    stepValid,
    fieldValid,
    selectedAddress,
    addressList,
    editingSummary,
    setEditingSummary,
    scrollToIncompleteSection,
    payoutDone,
    setEmailValidation,
    setSubmittingClaims,
    stepLoading,
    nextButtonRef,
    summaryConfirmed,
    setNextBtnClicked,
  } = useSystemValues()
  const { clickButton } = useRealtimeContext()
  const [recalibrate, setRecalibrate] = useState(false)

  // FUNCTION TO BE REVIEWED AND TESTED
  const setUserDataFromDB = (data: DBData) => {
    const newUserData = (Object.keys(userData) as (keyof UserData)[]).reduce((acc, key) => {
      if (key in data && data[key as keyof DBData]) {
        Object.assign(acc, { [key]: data[key as keyof DBData] })
      }
      return acc
    }, {} as UserData)

    setUserData(u => ({ ...u, ...newUserData }))
  }
  // recalculate dynamic height when height of element changes
  useEffect(() => {
    setStepLoading(false)
    if (currStep > STEP.SIGNATURE) {
      localStorage.clear()
    }
    if (step === currStep) {
      const resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
          if (entry.target === ref.current) {
            setRecalibrate(true)
          }
        }
      })
      let currentRef = ref.current
      if (currentRef) {
        resizeObserver.observe(currentRef)
      }

      // Clean up the observer when the component unmounts
      return () => {
        if (currentRef) {
          resizeObserver.unobserve(currentRef)
        }
      }
    }

    if (currStep === STEP.SUMMARY) {
      setEditingSummary(false)
    }
    // eslint-disable-next-line
  }, [currStep])

  useEffect(() => {
    if (!ref.current) {
      return
    }
    if (step === currStep) {
      if (recalibrate) {
        setTimeout(() => {
          const el = ref.current?.getBoundingClientRect()
          if (el?.height) setCurrentStepHeight(el.height)
          setRecalibrate(false)
        }, 500) // timeout has to be same duration as slide animation
      }
    }
    //eslint-disable-next-line
  }, [currStep, recalibrate, ref.current])

  const base64ToFile = async (base64String: string) =>
    new File([await fetch(base64String).then(res => res.blob())], `${+new Date()}.png`)

  const address_toast = () => {
    if (useManualAddr) {
      const { addressLine1, townOrCity } = manualAddr
      if (!townOrCity) {
        toast(ToastError.TOWN)
      }
      if (!addressLine1) {
        toast(ToastError.ADDRESS_LINE_1)
      }
    } else {
      if (userData.postCode && addressList?.length > 0 && !selectedAddress) {
        toast(ToastError.SELECTED_ADDRESS)
      }
      if (userData.postCode && addressList?.length === 0 && !selectedAddress) {
        toast(ToastError.ADDRESS_PULSE)
      }
    }
    if (!isValid(userData.postCode) || (useManualAddr && !isValid(manualAddr.postCode))) {
      toast(ToastError.POSTCODE)
    }
  }
  //SIMULATE CLICKING THE NEXT BUTTON WHEN MAIL VALIDATION IS DONE
  useEffect(() => {
    if (currStep !== STEP.CONTACT || !emailValidation.proceed) return
    if (!emailValidation.loading && emailValidation.proceed) {
      setTimeout(() => {
        void nextStep()
      }, 0)
      setStepLoading(false)
      setEmailValidation(v => ({ ...v, proceed: false }))
    }
  }, [emailValidation.loading, emailValidation.proceed])

  const INDEXES = ['first', 'second', 'third', 'fourth', 'fifth']

  const nextStep = async () => {
    if (step !== currStep) return
    let proceed = false
    setStepLoading(true)
    setNextBtnClicked(true)
    let refund_toast = () => {
      if (!payoutDone) {
        toast(ToastError.CUSTOM, `Please confirm you did not receive another payout`, `payout-done-toast`)
      }
      for (let index = refunds.length - 1; index >= 0; index--) {
        const refund = refunds[index]
        const lender = refund.lender

        if (refund.lender) {
          if (!refund.documents?.length) {
            toast(
              ToastError.CUSTOM,
              `Please upload at least one offer letter for all refunds from "${lender}"`,
              `${lender}-refund-documents-toast` // using lender in id to avoid duplication
            )
          }
          if (!(+refund?.tax_deduction.replace(/,/g, '') > 0)) {
            toast(
              ToastError.CUSTOM,
              `Please enter the ${INDEXES[index]} tax deduction amount for "${lender}"`,
              `${refund.id}-refund-tax-toast`
            )
          }
          if (!(+refund?.amount.replace(/,/g, '') > 0)) {
            toast(
              ToastError.CUSTOM,
              `Please enter the ${INDEXES[index]} total PPI amount you received from "${lender}"`,
              `${refund.id}-refund-amount-toast`
            )
          }
          if (!refund.year) {
            toast(
              ToastError.CUSTOM,
              `Please select the year you received a ${INDEXES[index]} refund from "${lender}"`,
              `${refund.id}-refund-year-toast`
            )
          }
        } else {
          toast(ToastError.CUSTOM, `Please select a lender for all refunds added`, `${refund.id}-refund-lender-toast`)
          continue
        }
      }
    }
    switch (currStep) {
      case STEP.EMPLOYMENT_STATUS:
        setFirstEvents({
          ...firstEvents,
          employment_status: false,
        })
        if (stepValid[STEP.EMPLOYMENT_STATUS]) {
          const valueChanged = userData.employment_status !== dbData.employment_status
          if ((userEmail || linkCode) && valueChanged) {
            const { data, error } = await upsertDetails({
              employment_status: userData.employment_status,
              brand: Brands[brand!],
              ...(userEmail ? { email: userEmail } : { link_code: linkCode }),
            })
            if (data) {
              setDbData(data)
            }
            if (error) {
              catchError(error)
            }
          }
          if (userData.employment_status !== EmploymentStatus.UNEMPLOYED) proceed = true
          else setStep(STEP.CONTACT)
        } else {
          toast(ToastError.EmploymentStatus)
        }
        break
      case STEP.EARNINGS:
        setFirstEvents({
          ...firstEvents,
          earnings: false,
        })
        if (stepValid[STEP.EARNINGS]) {
          const valueChanged = userData.earnings !== dbData.earnings
          if ((userEmail || linkCode) && valueChanged) {
            const { data, error } = await upsertDetails({
              earnings: userData.earnings,
              brand: Brands[brand!],
              ...(userEmail ? { email: userEmail } : { link_code: linkCode }),
            })
            if (data) {
              setDbData(data)
            }
            if (error) {
              catchError(error)
            }
          }
          proceed = true
        } else {
          toast(ToastError.EARNINGS)
        }
        break
      case STEP.CONTACT:
        setFirstEvents({
          ...firstEvents,
          phone: false,
          email: false,
          firstName: false,
          lastName: false,
          day: false,
          month: false,
          year: false,
          details: false,
        })
        const { insurance, signatureData, ...details } = userData
        if (emailValidation.loading) {
          setEmailValidation(v => ({ ...v, proceed: true }))
          return
        }

        if (stepValid[STEP.CONTACT]) {
          const formattedDetails = formatUserDetails(details)
          if (hasObjectValueChanged(formattedDetails, dbData)) {
            // if email has changed, copy current data to new row, otherwise only update changed fields
            delete dbData.id
            const diff =
              details.email === userEmail
                ? getObjectDifference(dbData, formattedDetails)
                : getObjectDifference({}, { ...dbData, insurance: null, ...formattedDetails }) // strip out empty fields;
            // set a new link_code either if there isnt an existing one or when user email has changed
            const { data, error } = await upsertDetails({
              ...utmParams,
              ...diff,
              email: details.email,
              user_ip: userIp,
              domain: 'https://quicktaxclaims.co.uk',
              device,
              brand: Brands[brand!],
            })
            if (error) {
              catchError(error)
            } else if (data) {
              setDbData(data)
              setUserDataFromDB(data)
              setUserEmail(details.email)
              if (data.email_verified) {
                setLinkCode(data.link_code)
              }
            }
          }
          proceed = true
        } else {
          const field_toasts = () => {
            if (!detailsChecked) {
              toast(ToastError.DETAILS_CONFIRMATION)
            }
            if (!fieldValid[FieldValidation.PHONE]) {
              toast(ToastError.TELEPHONE)
            }
            if (!fieldValid[FieldValidation.EMAIL]) {
              toast(ToastError.EMAIL)
            }
            if (!fieldValid[FieldValidation.LAST_NAME]) {
              toast(ToastError.LAST_NAME)
            }
            if (!fieldValid[FieldValidation.FIRST_NAME]) {
              toast(ToastError.FIRST_NAME)
            }
          }
          field_toasts()
        }
        break
      case STEP.EMAIL_VERIFICATION:
        break
      case STEP.REFUNDS:
        setFirstEvents({ ...firstEvents, refunds: false })
        setRefunds(
          refunds.map(refund => ({
            ...refund,
            firstEvent: {
              year: false,
              amount: false,
              tax_deduction: false,
            },
          }))
        )
        if (stepValid[STEP.REFUNDS]) {
          localStorage.setItem('refunds_data', JSON.stringify(refunds))
          if (hasObjectValueChanged(refunds, dbData.refunds_breakdown || {})) {
            const { data, error } = await upsertDetails({
              refunds_breakdown: refunds.map(({ firstEvent, ...others }) => ({ ...others })),
              brand: Brands[brand!],
              email: userData.email,
            })
            if (data) {
              setDbData(data)
            }
            if (error) {
              catchError(error)
            }
          }
          proceed = true
        } else {
          refund_toast()
        }
        break
      case STEP.DOB:
        setFirstEvents({
          ...firstEvents,
          day: false,
          year: false,
          month: false,
        })
        if (stepValid[STEP.DOB]) {
          const { email, day, month, year } = userData
          const { birthdate_str } = formatUserDetails({ day, month, year })
          if (birthdate_str !== formatUserDetails(dbData).birthdate_str) {
            const { data, error } = await upsertDetails({
              birthdate_str,
              brand: Brands[brand!],
              email,
            })
            if (data) {
              setDbData(data)
            }
            if (error) {
              catchError(error)
            }
          }
          proceed = true
        } else {
          toast(ToastError.DOB)
        }
        break
      case STEP.ADDRESS:
        setFirstEvents({
          ...firstEvents,
          postCode: false,
          ...(useManualAddr ? { addressLine1: false, townOrCity: false } : { address: addressList.length === 0 }),
        })
        let { address, postCode, email } = userData
        if (useManualAddr) {
          const { addressLine1, addressLine2, townOrCity, postCode: pc } = manualAddr
          if (!addressLine1 || !townOrCity) {
            address = '' //prevent proceeding
          } else {
            address = `${addressLine1}, ${addressLine2 ? addressLine2 + ', ' : ''}${townOrCity}`
            postCode = pc
            setSelectedAddress(address)
            setUserData(prev => ({ ...prev, address, postCode: pc }))
          }
        }
        if (stepValid[STEP.ADDRESS]) {
          if (address !== dbData.address) {
            const { data, error } = await upsertDetails({
              address,
              postCode,
              brand: Brands[brand!],
              email,
            })
            if (data) {
              setDbData(data)
            }
            if (error) {
              catchError(error)
            }
          }
          proceed = true
        } else {
          address_toast()
        }
        break
      case STEP.INSURANCE:
        setFirstEvents({ ...firstEvents, insurance: false })
        if (stepValid[STEP.INSURANCE]) {
          if (userData.insurance !== dbData.insurance) {
            const { data, error } = await upsertDetails({
              email: userData.email,
              insurance: userData.insurance?.replace(/-/g, ''),
              brand: Brands[brand!],
            })
            if (data) {
              setDbData(data)
            }
            if (error) {
              catchError(error)
            }
          }
          proceed = true
        } else {
          toast(ToastError.INSURANCE)
        }
        break
      case STEP.SUMMARY:
        setFirstEvents(prev => ({ ...prev, summary: false }))
        if (summaryConfirmed) {
          const refunds_summary = {} as {
            [year: string]: {
              amount: string
              tax_deduction: string
              gross: string
              net: string
              pdf_url?: string
            }
          }

          for (const refund of refunds) {
            const lender_year = refund.year
            const prev_data = refunds_summary[lender_year] || {
              amount: 0,
              tax_deduction: 0,
            }
            const amount = (+prev_data['amount'] + +normalizeAmount(refund.amount)).toFixed(2)
            const tax_deduction = (+prev_data['tax_deduction'] + +normalizeAmount(refund.tax_deduction)).toFixed(2)
            const gross = (+tax_deduction / 0.2).toFixed(2)
            const net = (+gross - +tax_deduction).toFixed(2)
            let pdf_url = ''
            const pdfResp = await (
              await fetch('/api/generate-pdf', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: userData.email, images: refund.documents }),
              })
            ).json()
            if (!pdfResp.error && pdfResp.data) {
              pdf_url = pdfResp.data.url
            }
            refunds_summary[lender_year] = {
              amount,
              tax_deduction,
              gross,
              net,
              pdf_url,
            }
          }

          if (hasObjectValueChanged(refunds_summary, dbData.refunds_summary || {})) {
            const { data, error } = await upsertDetails({
              refunds_summary,
              refunds_breakdown: refunds,
              brand: Brands[brand!],
              email: userData.email,
            })
            if (data) {
              setDbData(data)
            }
            if (error) {
              catchError(error)
            }
          }
          setStep(STEP.SIGNATURE)
        } else {
          if (!summaryConfirmed) {
            toast(ToastError.SUMMARY_TERMS)
          }
          refund_toast()
        }
        break
      case STEP.SIGNATURE:
        setFirstEvents({
          ...firstEvents,
          signatureData: false,
          signatureTermsChecked: false,
        })
        if (stepValid[STEP.SIGNATURE]) {
          const signatureUrlPrefix = 'https://zkfqakvzqywbqfuvgyzt.supabase.co/storage/v1/object/public/signatures/'
          const storage = (await import('@qtc-repo/common/client')).default.storage
          const { data: sigData } = await storage
            .from('signatures')
            .upload(`claim-form/${+new Date()}.png`, await base64ToFile(userData.signatureData))

          const { data, error } = await upsertDetails({
            email: userData.email,
            signatureUrl: signatureUrlPrefix + sigData?.path,
            completed: true,
            brand: Brands[brand!],
          })

          if (data) {
            setDbData(data)
          }
          if (error) {
            catchError(error)
          }
          setShowLoadingPage(true)
          setSubmittingClaims(true)
          setTimeout(() => {
            setShowLoadingPage(false)
            setSubmittingClaims(false)
            setStep(STEP.ALL_DONE)
          }, 5000)
        } else {
          toast(ToastError.SIGNATURE)
        }
        break
      case STEP.ALL_DONE:
        setStep(STEP.INIT)
        break
      default:
        break
    }
    document.getElementById('btnNext')?.blur()
    if (proceed) {
      let nextStep = editingSummary ? STEP.SUMMARY : getNextStep()
      if (nextStep === STEP.EMAIL_VERIFICATION && userData.email_verified) {
        nextStep++
      }
      setStep(nextStep)
    } else {
      scrollToIncompleteSection()
    }
    if (!emailValidation.loading) {
      setStepLoading(false)
    }
  }
  /**
   * This state value hides all the children of inactive steps by setting their visibility to hidden so they don't mess up tabbing flow
   */
  const [hideChildren, setHideChildren] = useState(false)

  useEffect(() => {
    setTimeout(() => setHideChildren(currStep !== step), 200)
  }, [currStep])

  return (
    <div
      ref={ref}
      data-testid={`claim_step_${step}`}
      className={`[&_*]:linear absolute w-full px-1 transition-[visibility,left]  ease-in  [&_*]:transition-[visibility] delay-${Math.abs(
        50 * (currStep - step) || 50
      )} duration-500 ${
        step === currStep
          ? 'opacity-1 visible left-0'
          : step < currStep
            ? `invisible -left-[150%]`
            : `invisible left-[100vw]`
      } ${hideChildren ? '[&_*]:invisible' : ''}`}
    >
      <Title step={step} />
      <ClaimStepFormWrapper onSubmit={nextStep}>
        {children}
        <TempDetails />
        {![STEP.ALL_DONE, STEP.EMAIL_VERIFICATION].includes(step) && (
          <div className={'mt-10'}>
            {step === STEP.STORYBOOK_SHELL ? (
              <div className={'h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700 md:h-20'} />
            ) : (
              <>
                <div className="h-1 w-full text-lg" />
                <NextButton
                  timer={getNextButtonTimers(step)}
                  buttonRef={nextButtonRef}
                  loading={stepLoading}
                  label={
                    step === STEP.EMAIL_VERIFICATION && userData.email_verified
                      ? 'Resend verification mail'
                      : getNextButtonLabels(step)
                  }
                  helper={NEXT_BUTTON_HELPERS(step, openPdf)}
                  secure={step !== STEP.EMAIL_VERIFICATION}
                  id={`btnNext-${step}`}
                  showArrow={step !== STEP.EMAIL_VERIFICATION}
                  onClick={e => {
                    if (e.isTrusted) {
                      clickButton(`btnNext-${step}`)
                    }
                  }}
                />
              </>
            )}
          </div>
        )}
      </ClaimStepFormWrapper>
    </div>
  )
}

const ClaimStepFormWrapper: FC<{ children: ReactNode; onSubmit: VoidFunction }> = ({ children, onSubmit }) => {
  return (
    <form
      className={'mb-20 mt-10'}
      onSubmit={e => {
        e.preventDefault()
        onSubmit()
      }}
    >
      {children}
    </form>
  )
}
export default ClaimStep
