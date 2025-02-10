'use client'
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
import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import { useSystemValues } from './ValueContext'
import {
  DBData,
  STEP,
  UserData,
  REFUNDS,
  EmploymentStatus,
  ToastError,
  Brands,
  FieldValidation,
  Earnings,
  REFUND_YEARS,
} from '@qtc-repo/common/constants'
import { useEmailValidator } from '@qtc-repo/common/hooks/useEmailValidator'
import {
  disableScroll,
  enableScroll,
  excludeEmptyFields,
  formatInsurance,
  formatUserDetails,
  getBase64Image,
  getObjectDifference,
  hasObjectValueChanged,
  normalizeAmount,
  parseDataAsArray,
  toast,
  validateRefund,
} from '@qtc-repo/common/utils'
import { getDbUserObjFromClerkUser, getInitStepFromServerData } from '../lib/utils'
import { isValid, parse } from 'postcode'
import { isMobile, isTablet, mobileModel, mobileVendor } from 'react-device-detect'
import { RealtimeDataType, useRealtimeContext } from './RealtimeContext'
import useDeepCompareEffect from '../hooks/useDeepCompareEffect'
import useSupabaseClerkClient from '../hooks/useSupabaseClerkClient'
import { useUser } from '@clerk/nextjs'
import { debounce } from 'lodash'
import { useServerProps } from './ServerPropsContext'
import { FileService } from 'lib/FileService'

const deviceType = isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop'

export interface ClaimLogicContextType {
  init: boolean
  startClaim: boolean
  setStartClaim: Dispatch<SetStateAction<boolean>>
  onStartClaim: VoidFunction
  goToPrevStep: VoidFunction
  push: (url: string, options?: any) => Promise<void>
  routeLoading: boolean
  setRouteLoading: Dispatch<SetStateAction<boolean>>
  goToNextStep: VoidFunction
  QRLink: string
}
export const ClaimLogicContext = createContext({} as ClaimLogicContextType)

export const ClaimLogicProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [init, setInit] = useState(true)
  const [QRLink, setQRLink] = useState('')
  const { pageProps } = useServerProps()
  const [startClaim, setStartClaim] = useState(pageProps.initStep > STEP.INIT)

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
    showAuthPage,
    setShowAuthPage,
  } = useSystemValues()

  const { ValidateEmail } = useEmailValidator()
  const { joinRoom, channel, sendData, isEmitting, setIsEmitting, onQRScanned, removeChannel } = useRealtimeContext()
  const { isLoaded, user, isSignedIn } = useUser()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const supabaseClerkClient = useSupabaseClerkClient()
  const supabaseClient = supabaseClerkClient?.getClient()

  const upsertDetails = async (
    details: Record<string, any>
  ): Promise<{
    data: DBData | null
    error: any
  }> => {
    if (!details.email) {
      return { data: null, error: new Error('At least one unique column required') }
    }
    if (!supabaseClient) return { data: null, error: new Error('Internal error') }
    const { data, error } = await supabaseClient
      .from(process.env.NEXT_PUBLIC_TABLE_NAME!)
      .upsert(
        {
          ...excludeEmptyFields(details),
        },
        {
          onConflict: 'email',
          ignoreDuplicates: false,
        }
      )
      .select()
      .single()
    if (error) {
      console.error('an error occured', error)
    }
    return Promise.resolve({ data, error })
  }
  const buildQRLink = useCallback(() => {
    if (!user) return
    const url = `https://${process.env.NEXT_PUBLIC_VERCEL_URL?.replace('https://', '')}/api/get-token?sub=${user.id}&qrcode=true`
    setQRLink(url)
  }, [user])

  const fetchUserData = useCallback(async () => {
    let user_data = {} as UserData
    if (!supabaseClient || !user || !isLoaded) return

    let userObj = getDbUserObjFromClerkUser(user)
    // set data from supabase if available
    userObj = {
      ...userObj,
      ...(pageProps.data?.firstName && { firstName: pageProps.data.firstName }),
      ...(pageProps.data?.lastName && { lastName: pageProps.data.lastName }),
      ...(pageProps.data?.phone && { phone: pageProps.data.phone }),
    }
    const existingData = localStorage.getItem('usr_data')
    if (existingData) {
      const data = excludeEmptyFields(JSON.parse(existingData) as UserData)
      if (data.signatureData || pageProps.syncStorage) {
        Object.assign(userObj, data)
      }
    }
    if (pageProps.data) {
      const updatedData = {
        ...pageProps.data,
        ...excludeEmptyFields({ ...formatUserDetails(userObj), signatureData: userObj.signatureData }),
      } as DBData & { signatureData: string }
      user_data = await getPrevData(updatedData)
      const newStep = getInitStepFromServerData(updatedData)
      if (newStep > STEP.CONTACT) {
        setDetailsChecked(true)
      }
      if (pageProps.syncStorage) {
        setStep(newStep)
        void upsertDetails(updatedData)
      }
    }
    return user_data
  }, [supabaseClient, user, isLoaded, pageProps])

  useEffect(() => {
    if (!pageProps || pageProps.init || isNaN(pageProps.initStep)) return

    if (showAuthPage) {
      setStep(STEP.AUTH)
    } else {
      pageProps.initStep === STEP.INIT
        ? (() => {
            router.push('/')
          })()
        : setStep(pageProps.initStep)
    }
  }, [pageProps])

  // RESET THE VARIABLE ONCE NAVIGATION IS DETECTED
  useEffect(() => {
    if (showAuthPage && step !== STEP.AUTH) {
      setShowAuthPage(false)
    }
    return () => {
      setShowAuthPage(false)
    }
  }, [step])

  useEffect(() => {
    setReady(startClaim)
  }, [startClaim])

  useEffect(() => {
    if (isLoaded && user && isSignedIn && supabaseClient && !pageProps.init) {
      fetchUserData().then(user_data => {
        if (!user_data?.signatureData) localStorage.clear()
      })
    }
  }, [isLoaded, user, isSignedIn, supabaseClient, pageProps])
  useEffect(() => {
    if (!isLoaded) return
    ;(async () => {
      if (!user) {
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
      if (pageProps.init) return
      const data = pageProps.data
      if (data) {
        setDbData(_ => ({ ...data }))
        setUserEmail(data.email)
        setUserPhone(data.phone)
        setDetailsChecked(true)
      }
      setDevice(`${mobileVendor} ${mobileModel} (${deviceType})`)
      try {
        const { userIp } = await (await fetch('/api/ip')).json()
        setUserIp(userIp)
        if (userIp && pageProps.data) {
          await upsertDetails({
            user_ip: userIp,
          })
        }
      } catch (e: any) {
        console.error('IP FETCH ERROR: ', e.message)
      }
      setInit(false)
    })()
    //eslint-disable-next-line
  }, [isLoaded, user, pageProps])

  useEffect(() => {
    if (!isLoaded || pageProps.sessionToken) return
    if (isLoaded && !user && !localStorage.getItem('usr_data')) {
      setShowBackdrop(false)
    }
    if (init) {
      disableScroll()
      return
    }
    setTimeout(() => {
      buildQRLink()
      if (!pageProps.joinedWithQR) {
        const nextStep = pageProps.initStep === STEP.AUTH ? STEP.AUTH : getNextStep()
        setStep(nextStep)
        setStartClaim(nextStep > STEP.INIT)
      }
      setTimeout(() => {
        setShowBackdrop(false)
        enableScroll()
      }, 1000)
    }, 0)
    //eslint-disable-next-line
  }, [init, isLoaded, user, pageProps])

  useEffect(() => {
    if (!isLoaded || !channel || !supabaseClient) return
    if (pageProps.joinedWithQR) {
      setTimeout(onQRScanned, 600)
    }
  }, [isLoaded, supabaseClient, channel, pageProps])

  useDeepCompareEffect(() => {
    if (!isLoaded || !user || !channel || !supabaseClient) return
    if (isEmitting) {
      setIsEmitting(false)
    } else if (refunds.length) {
      sendData(RealtimeDataType.REFUNDS, refunds)
      void upsertDetails({ email: userEmail, refunds_breakdown: refunds })
    }
  }, [refunds, user, isLoaded, supabaseClient])

  useEffect(() => {
    if (!user || !userEmail || init) return

    const debouncedSendData = debounce(() => {
      sendData(RealtimeDataType.REFUNDS_CHECKBOX, payoutDone)
    }, 500)

    const debouncedUpsertDetails = debounce(async () => {
      await upsertDetails({ payoutDone, email: userEmail })
    }, 500)

    debouncedSendData()
    debouncedUpsertDetails()

    return () => {
      debouncedSendData.cancel()
      debouncedUpsertDetails.cancel()
    }
  }, [payoutDone, userEmail, user])

  useEffect(() => {
    if (!userEmail || init) return

    const debouncedSendData = debounce(() => {
      sendData(RealtimeDataType.SUMMARY_CHECKBOX, summaryConfirmed)
    }, 500)

    const debouncedUpsertDetails = debounce(async () => {
      await upsertDetails({ summaryConfirmed, email: userEmail })
    }, 500)

    debouncedSendData()
    debouncedUpsertDetails()

    return () => {
      debouncedSendData.cancel()
      debouncedUpsertDetails.cancel()
    }
  }, [summaryConfirmed, userEmail])

  useEffect(() => {
    if (!Object.keys(stepValid).length) {
      return
    }
    localStorage.setItem('step_valid', JSON.stringify(stepValid))
  }, [JSON.stringify(stepValid)])

  useEffect(() => {
    if (supabaseClient && isLoaded && user && !init && !channel) {
      joinRoom()
    }
    return removeChannel
  }, [isLoaded, user, channel, init, supabaseClient])

  const [routeLoading, setRouteLoading] = useState(false)
  const [transitionLoading, startTransition] = useTransition()

  const push = useCallback(
    async (url: string, options?: any): Promise<void> => {
      return new Promise(resolve => {
        setRouteLoading(true)
        startTransition(() => {
          router.push(url)
          setRouteLoading(false)
          resolve()
        })
      })
    },
    [router, setRouteLoading]
  )

  useEffect(() => {
    if (step > STEP.INIT) {
      setStartClaim(true)

      if (searchParams && pathname !== '/claim') {
        const query = Object.fromEntries(searchParams.entries()) // Convert searchParams to an object
        router.push(`/claim?${new URLSearchParams(query).toString()}`) // Preserve query params
      }
    }
  }, [step, STEP, pathname, searchParams, router, setStartClaim])

  const onStartClaim = useCallback(() => {
    const nextStep = Math.max(STEP.EMPLOYMENT_STATUS, getNextStep())
    setStep(nextStep)
  }, [getNextStep, setStep, user])

  const getPrevData = async (data: DBData & { signatureData: string }): Promise<UserData> => {
    if (!data) {
      return {} as UserData
    }
    setDbData(_ => ({ ...data }))
    setUserPhone(data.phone)
    let dob = { day: '', month: '', year: '' }
    if (data?.birthdate_str) {
      const separator = data.birthdate_str.includes('/') ? '/' : data.birthdate_str.includes('-') ? '-' : ' '
      const [day, month, year] = data.birthdate_str.split(separator)
      dob = { day, month, year }
    }
    let signatureData = data.signatureData || ''
    if (data?.signatureUrl) {
      const fileService = new FileService(supabaseClient!, 'signatures')
      const signatureUrl = await fileService.constructImageUrl(data.signatureUrl)
      signatureData = await getBase64Image(signatureUrl)
    }

    if (data?.refunds_breakdown) {
      const refunds = parseDataAsArray(data.refunds_breakdown)
      setRefunds(refunds)
    }
    if (data.payoutDone) {
      setPayoutDone(data.payoutDone)
    }
    if (data.summaryConfirmed) {
      setSummaryConfirmed(data.summaryConfirmed)
    }

    const user_data = {
      firstName: data?.firstName ? data.firstName : '',
      lastName: data?.lastName ? data.lastName : '',
      email: data?.email ? data.email : '',
      postCode: (parse(data?.postCode || '').postcode as string) || '',
      address: data?.address ? data.address : '',
      day: dob.day,
      month: dob.month,
      year: dob.year,
      phone: data?.phone || '',
      signatureData,
      earnings: Object.values(Earnings).includes(data?.earnings as Earnings) ? data.earnings : '',
      employment_status: Object.values(EmploymentStatus).includes(data?.employment_status as EmploymentStatus)
        ? data.employment_status
        : '',
      insurance: data?.insurance ? formatInsurance(data.insurance) : '',
      email_verified: data?.email_verified || false,
    } as UserData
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
    return user_data
  }
  const goToPrevStep = useCallback(async () => {
    if (step - 1 === STEP.INIT) {
      router.replace('/')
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
        //skip auth page if user is signed in
        if (newStep === STEP.AUTH && user) {
          newStep--
        }
        return newStep
      })
    }
  }, [userData, editingSummary, setEditingSummary, router, step])

  const base64ToFile = async (base64String: string) => {
    const base64Data = base64String.replace(/^data:image\/\w+;base64,/, '')
    const binaryData = Buffer.from(base64Data, 'base64')
    const blob = new Blob([binaryData], { type: 'image/png' })
    return new File([blob], `signature_${Date.now()}.png`, { type: 'image/png' })
  }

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
    let refund_toast = (withDocs?: boolean) => {
      if (!payoutDone) {
        toast(ToastError.CUSTOM, `Please confirm you did not receive another payout`, `payout-done-toast`)
      }
      for (let index = refunds.length - 1; index >= 0; index--) {
        const refund = refunds[index]
        const lender = refund.lender

        if (refund.lender) {
          if (!refund.documents?.length && withDocs) {
            toast(
              ToastError.CUSTOM,
              `Please upload at least one offer letter for all refunds from "${lender}"`,
              `${lender}-refund-documents-toast` // using lender in place of id to avoid duplication of toasts per lender
            )
          }
          if (!(+refund?.tax_deduction.replace(/,/g, '') > 0)) {
            toast(
              ToastError.CUSTOM,
              `Please enter the tax deduction amount for "${lender}"`,
              `${refund.id}-refund-tax-toast`
            )
          }
          if (!(+refund?.amount.replace(/,/g, '') > 0)) {
            toast(
              ToastError.CUSTOM,
              `Please enter the total PPI amount you received from "${lender}"`,
              `${refund.id}-refund-amount-toast`
            )
          }
          if (!refund.year || !REFUND_YEARS.includes(refund.year)) {
            toast(
              ToastError.CUSTOM,
              `Please select the year you received a refund from "${lender}"`,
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
          if (userEmail && valueChanged) {
            const { data, error } = await upsertDetails({
              employment_status: userData.employment_status,
              brand: Brands[brand!],
              email: userEmail,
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
          if (!userData.earnings) toast(ToastError.EARNINGS)
        }
        break
      case STEP.CONTACT:
        setFirstEvents({
          ...firstEvents,
          phone: false,
          firstName: false,
          lastName: false,
          details: false,
        })
        const { insurance, signatureData, ...details } = userData
        if (emailValidation.loading) {
          setEmailValidation(v => ({ ...v, proceed: true }))
          return
        }

        if (stepValid[STEP.CONTACT]) {
          const formattedDetails = formatUserDetails(details)
          if (details.email && hasObjectValueChanged(formattedDetails, dbData)) {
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
      case STEP.AUTH:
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
              payoutDone: true,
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
          if (!addressLine1 || !townOrCity || !isValid(pc)) {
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
        } else {
          // toast(ToastError.INSURANCE)
        }
        //insurance not compulsory at this step
        proceed = true
        break
      case STEP.SUMMARY:
        setFirstEvents(prev => ({ ...prev, summary: false }))
        if (!refunds.every(validateRefund)) {
          setStep(STEP.REFUNDS)
          setTimeout(() => {
            scrollToIncompleteSection({ defaultStep: STEP.REFUNDS, validateWithDocs: true })
            refund_toast(true)
          }, 650)
          break
        }
        if (!stepValid[STEP.INSURANCE]) {
          setStep(STEP.INSURANCE)
          setEditingSummary(true)
          toast(ToastError.INSURANCE)
          break
        }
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
          const filenameRes = await fetch(`/api/signatures/get-name`)
          const { filename } = await filenameRes.json()
          const fileService = new FileService(supabaseClient!, 'signatures')
          const signatureUrl = await fileService.uploadFile(await base64ToFile(userData.signatureData), filename)

          const { data, error } = await upsertDetails({
            email: userData.email,
            signatureUrl,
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
        QRLink,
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
