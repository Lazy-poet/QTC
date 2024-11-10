import {
  useEffect,
  useState,
  createContext,
  FC,
  Dispatch,
  SetStateAction,
  useCallback,
  useTransition,
  useContext,
} from 'react'
import { useRouter } from 'next/router'
import { useSystemValues } from '@/contexts/ValueContext'
import {
  DBData,
  STEP,
  UserData,
  REFUNDS,
  PageProps,
  EmploymentStatus,
  ToastError,
  Brands,
  FieldValidation,
} from '@qtc-repo/common/constants'
import { useEmailValidator } from '@qtc-repo/common/hooks/useEmailValidator'
import {
  disableScroll,
  enableScroll,
  formatUserDetails,
  getBase64Image,
  getObjectDifference,
  hasObjectValueChanged,
  normalizeAmount,
  parseDataAsArray,
  toast,
} from '@qtc-repo/common/utils'
import { verifyEmail } from '../lib/utils'
import { isValid, parse } from 'postcode'
import { isMobile, isTablet, mobileModel, mobileVendor } from 'react-device-detect'
import { RealtimeDataType, useRealtimeContext } from './RealtimeContext'
import useDeepCompareEffect from '@/hooks/useDeepCompareEffect'
import { Url } from 'next/dist/shared/lib/router/router'
import useSupabaseClerkClient from '@/hooks/useSupabaseClerkClient'
import { useAuth, useUser } from '@clerk/nextjs'

const deviceType = isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop'

export interface ClaimLogicContextType {
  init: boolean
  startClaim: boolean
  setStartClaim: Dispatch<SetStateAction<boolean>>
  onStartClaim: VoidFunction
  goToPrevStep: VoidFunction
  push: (url: Url, as?: Url, options?: any) => Promise<void>
  routeLoading: boolean
  setRouteLoading: Dispatch<SetStateAction<boolean>>
  goToNextStep: VoidFunction
}
export const ClaimLogicContext = createContext({} as ClaimLogicContextType)

export const ClaimLogicProvider: FC<{ children: React.ReactNode; props: PageProps }> = ({ children, props }) => {
  const [init, setInit] = useState(true)
  const [startClaim, setStartClaim] = useState(props.initStep > STEP.INIT)
  const {
    step,
    setLinkCode,
    setDbData,
    setUserIp,
    setUserEmail,
    setUserPhone,
    setUserData,
    setFirstEvents,
    firstEvents,
    setDevice,
    setSelectedAddress,
    setStep,
    getNextStep,
    setRefunds,
    setPayoutDone,
    setDetailsChecked,
    stepValid,
    setStepValid,
    setSummaryConfirmed,
    setShowBackdrop,
    refunds,
    linkCode,
    payoutDone,
    editingSummary,
    setEditingSummary,
    userData,
    setReady,
    catchError,
    setShowLoadingPage,
    setSubmittingClaims,
    scrollToIncompleteSection,
    setStepLoading,
    setNextBtnClicked,
    brand,
    userEmail,
    dbData,
    emailVerificationSent,
    sendConfirmationEmail,
    detailsChecked,
    fieldValid,
    emailValidation,
    setEmailValidation,
    utmParams,
    userIp,
    device,
    useManualAddr,
    addressList,
    manualAddr,
    summaryConfirmed,
    selectedAddress,
  } = useSystemValues()
  const { ValidateEmail } = useEmailValidator()
  const { joinRoom, channel, sendData, isEmitting, setIsEmitting, onQRScanned, removeChannel } = useRealtimeContext()
  const { isLoaded, user, isSignedIn } = useUser()
  const router = useRouter()
  const supabaseClient = useSupabaseClerkClient()
  const props_link_code = props.link_code
  const upsertDetails = async (details: Record<string, any>): Promise<{ data: DBData | null; error: any }> => {
    if (!details.email) {
      return { data: null, error: new Error('At least one unique column required') }
    }
    if (!supabaseClient) return { data: null, error: new Error('Internal error') }
    const { data, error } = await supabaseClient
      .from(process.env.NEXT_PUBLIC_TABLE_NAME!)
      .upsert(
        {
          ...details,
        },
        {
          onConflict: 'email',
          ignoreDuplicates: false,
        }
      )
      .limit(1)
      .single()
    return Promise.resolve({ data, error })
  }

  useEffect(() => {
    setStep(props.initStep)
  }, [])

  useEffect(() => {
    if (router.query.signout === 'true') {
      localStorage.clear()
      router.replace('/', undefined, { shallow: true }).then(() => {
        window.location.reload()
      })
    }
  }, [router])

  useEffect(() => {
    setReady(startClaim)
  }, [startClaim, setReady])

  const fetchUserData = useCallback(async () => {
    if (!supabaseClient || !user || !isLoaded) return
    const email = user.emailAddresses[0]?.emailAddress
    setUserEmail(email)
    const userObj = {
      email,
      ...(user?.firstName && { firstName: user?.firstName }),
      ...(user?.lastName && { lastName: user?.lastName }),
      ...(user?.phoneNumbers[0] && { phone: user?.phoneNumbers[0].phoneNumber }),
    }
    setUserData(d => ({ ...d, ...userObj }))
    const { data, error } = await supabaseClient.from(process.env.NEXT_PUBLIC_TABLE_NAME!).select().match({ email })
    if (data && data[0]) {
      await getPrevData({
        ...data[0],
        ...userObj,
      })
    }
  }, [supabaseClient, user, isLoaded])

  useEffect(() => {
    if (!supabaseClient) return
    if (isLoaded && user && isSignedIn) {
      localStorage.clear()
      fetchUserData()
    }
  }, [isLoaded, user, isSignedIn, supabaseClient])

  useEffect(() => {
    if (!isLoaded) return
    ;(async () => {
      // disable auto brand switching
      // const minutes = new Date().getMinutes()
      // const brand = Math.floor(minutes / 10) % 2
      // setBrand(brand)
      if (isLoaded && !user) {
        const usr_dat = localStorage.getItem('usr_data')
        if (usr_dat) {
          const data = JSON.parse(usr_dat) as UserData
          setUserData(data)
          for (const i in data) {
            let key = i as keyof UserData
            if (key !== 'email_verified' && data[key]) {
              firstEvents[key] = false
            }
          }
          if (data.email) {
            void ValidateEmail(data.email)
          }
          setFirstEvents({ ...firstEvents })
        }
        const step_valid = localStorage.getItem('step_valid')
        if (step_valid) {
          const data = JSON.parse(step_valid) as Record<STEP, boolean>
          setStepValid(data)
        }
        const refundsData = localStorage.getItem('refunds_data')
        if (refundsData) {
          const data = JSON.parse(refundsData) as REFUNDS
          if (!Array.isArray(data)) {
            localStorage.removeItem('refunds_data')
          } else {
            setRefunds(data)
          }
        }
        const payoutDone = localStorage.getItem('payout_done')
        if (payoutDone) {
          const data = JSON.parse(payoutDone) as string
          setPayoutDone(data === 'true')
        }
        const checked = localStorage.getItem('details_checked')
        setDetailsChecked(checked === 'true')
        const confirmed = localStorage.getItem('summary_confirmed')
        setSummaryConfirmed(confirmed === 'true')
      }
      if (router.query.c && !props.link_code) {
        void push('/')
      }
      setLinkCode(props.link_code)
      const data = props.data
      if (data) {
        setDbData(_ => ({ ...data }))
        setUserEmail(data.email)
        setUserPhone(data.phone)
      }
      setDevice(`${mobileVendor} ${mobileModel} (${deviceType})`)
      const { userIp } = await (await fetch('/api/ip')).json()
      setUserIp(userIp)
      if (props.data) {
        await getPrevData(props.data)
        setDetailsChecked(true)
        await upsertDetails({
          user_ip: userIp,
        })
      }
      setInit(false)
    })()
    //eslint-disable-next-line
  }, [router.isReady, isLoaded, user])

  useEffect(() => {
    if (!localStorage.getItem('usr_data')) {
      setShowBackdrop(false)
    }
    if (init) {
      disableScroll()
      return
    }
    if (!isLoaded) return
    setTimeout(() => {
      if (!props.joinedWithQR) {
        const nextStep = getNextStep()
        setStep(nextStep)
        setStartClaim(nextStep > STEP.INIT)
      }
      setTimeout(() => {
        setShowBackdrop(false)
        enableScroll()
      }, 0)
    }, 100)

    //eslint-disable-next-line
  }, [init, isLoaded])

  useEffect(() => {
    if (init || !channel || !linkCode) return
    if (props.joinedWithQR) {
      setTimeout(onQRScanned, 600)
    }

    if (props.shouldVerifyEmail) {
      setTimeout(async () => {
        const { error } = await verifyEmail(linkCode)
        if (!error) {
          toast(ToastError.CUSTOM, 'Email verification successful', 'email-verification-toast', 'success', {
            duration: 3000,
          })
        }
      }, 600)
    }
  }, [init, linkCode, channel])

  useDeepCompareEffect(() => {
    if (!linkCode || !channel) return
    if (isEmitting) {
      setIsEmitting(false)
    } else if (refunds.length) {
      process.env.NODE_ENV === 'development' && console.log('STEP 1----- should send data', refunds)
      sendData(RealtimeDataType.REFUNDS, refunds)
      void upsertDetails({ link_code: linkCode, refunds_breakdown: refunds })
    }
  }, [refunds, linkCode])

  useEffect(() => {
    if (props.data?.refunds_breakdown?.length && props.data?.birthdate_str) {
      setPayoutDone(true)
    }
  }, [props.data])
  useEffect(() => {
    sendData(RealtimeDataType.REFUNDS_CHECKBOX, payoutDone)
  }, [payoutDone])

  useEffect(() => {
    if (!Object.keys(stepValid).length) {
      return
    }
    localStorage.setItem('step_valid', JSON.stringify(stepValid))
  }, [JSON.stringify(stepValid)])

  useEffect(() => {
    if (linkCode && !init && !channel) {
      joinRoom(linkCode as string)
    }
    return removeChannel
  }, [linkCode, channel, init])

  const [routeLoading, setRouteLoading] = useState(false)
  const [transitionLoading, startTransition] = useTransition()

  useEffect(() => {
    const handleStart = () => {
      setRouteLoading(true)
    }
    const handleComplete = () => {
      setRouteLoading(false)
    }

    router.events.on('routeChangeStart', handleStart)
    router.events.on('routeChangeComplete', handleComplete)
    router.events.on('routeChangeError', handleComplete)

    return () => {
      router.events.off('routeChangeStart', handleStart)
      router.events.off('routeChangeComplete', handleComplete)
      router.events.off('routeChangeError', handleComplete)
    }
  }, [router])

  const push = async (url: Url, as?: Url, options?: any): Promise<void> => {
    return new Promise(resolve => {
      startTransition(async () => {
        setRouteLoading(true)
        await router.push(url, as, options)
        setRouteLoading(false)
        resolve()
      })
    })
  }
  useEffect(() => {
    if (step > STEP.INIT) {
      setStartClaim(true)
      if (router.pathname !== '/claim') {
        push({ pathname: '/claim', query: { ...router.query } })
      }
    }
  }, [step])
  const onStartClaim = useCallback(() => {
    const nextStep = Math.max(STEP.EMPLOYMENT_STATUS, getNextStep())
    setStep(user ? nextStep : STEP.EMPLOYMENT_STATUS)
    // if (nextStep >= STEP.CONTACT && !user) {
    //   push('/signin')
    // } else {
    //   setStep(nextStep)
    // }
  }, [getNextStep, setStep, user])

  const getPrevData = async (data: DBData) => {
    if (!data) {
      return
    }
    setDbData(_ => ({ ...data }))
    setUserPhone(data.phone)
    let dob = { day: '', month: '', year: '' }
    if (data?.birthdate_str) {
      const separator = data.birthdate_str.includes('/') ? '/' : data.birthdate_str.includes('-') ? '-' : ' '
      const [day, month, year] = data.birthdate_str.split(separator)
      dob = { day, month, year }
    }
    let signatureData = ''
    if (data?.signatureUrl) {
      signatureData = await getBase64Image(data.signatureUrl)
    }

    if (data?.refunds_breakdown) {
      const refunds = parseDataAsArray(data.refunds_breakdown)
      setRefunds(refunds)
    }
    /* update the form data with existing user data */

    const user_data = {
      firstName: data?.firstName ? data.firstName : '',
      lastName: data?.lastName ? data.lastName : '',
      email: data?.email ? data.email : '',
      postCode: data?.postCode ? (parse(data.postCode).postcode as string) : '',
      address: data?.address ? data.address : '',
      day: dob.day,
      month: dob.month,
      year: dob.year,
      phone: data?.phone || '',
      signatureData,
      earnings: data?.earnings || '',
      employment_status: data?.employment_status || '',
      insurance: data?.insurance || '',
      email_verified: data?.email_verified || false,
    }
    setUserData(user_data)
    if (user_data.email) {
      await ValidateEmail(user_data.email)
    }

    if (user_data.address) {
      setSelectedAddress(user_data.address)
    }
    setFirstEvents(prev => ({
      ...prev,
      ...(Object.keys(firstEvents) as (keyof typeof firstEvents)[]).reduce(
        (obj, ev) => {
          if (ev in data && data[ev as keyof DBData]) {
            obj[ev] = false
          }
          return obj
        },
        {} as typeof firstEvents
      ),
    }))
  }
  const authenticate = () => {}
  const goToPrevStep = useCallback(() => {
    if (step - 1 === STEP.INIT) {
      push({ pathname: '/', query: { ...router.query } }).then(() => {
        setStep(STEP.INIT)
        setStartClaim(false)
      })
    } else {
      setStep(prevStep => {
        if (editingSummary) {
          setEditingSummary(false)
        }
        let newStep = prevStep - 1

        if (
          newStep === STEP.EARNINGS &&
          (!userData.employment_status || userData.employment_status === EmploymentStatus.UNEMPLOYED)
        ) {
          newStep = STEP.EMPLOYMENT_STATUS
        }
        return newStep
      })
    }
  }, [userData, editingSummary, setEditingSummary, router, step])

  const INDEXES = ['first', 'second', 'third', 'fourth', 'fifth']
  const base64ToFile = async (base64String: string) =>
    new File([await fetch(base64String).then(res => res.blob())], `${+new Date()}.png`)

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
  const goToNextStep = async () => {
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
    switch (step) {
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
          if (userData.employment_status === EmploymentStatus.UNEMPLOYED) {
            proceed = true
          } else {
            setStep(STEP.EARNINGS)
          }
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
          // if (!emailVerificationSent) {
          //   await sendConfirmationEmail()
          // }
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
      case STEP.LOGIN:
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
      setStep(nextStep)
    } else {
      scrollToIncompleteSection()
    }
    if (!emailValidation.loading) {
      setStepLoading(false)
    }
  }
  return (
    <ClaimLogicContext.Provider
      value={{
        init,
        setStartClaim,
        startClaim,
        onStartClaim,
        goToPrevStep,
        push,
        routeLoading: transitionLoading || routeLoading,
        setRouteLoading,
        goToNextStep,
      }}
    >
      {children}
    </ClaimLogicContext.Provider>
  )
}

export const useClaimLogicContext = () => {
  const context = useContext(ClaimLogicContext)
  if (!context) {
    throw new Error('useClaimLogicContextmust be used within a ClaimLogicProvider')
  }
  return context
}
