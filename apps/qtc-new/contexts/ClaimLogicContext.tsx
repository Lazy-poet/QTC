import { useEffect, useState, createContext, FC, Dispatch, SetStateAction, useCallback, useTransition } from 'react'
import { useRouter } from 'next/router'
import { useSystemValues } from '@/contexts/ValueContext'
import { DBData, STEP, UserData, REFUNDS, PageProps, EmploymentStatus, ToastError } from '@qtc-repo/common/constants'
import { useEmailValidator } from '@qtc-repo/common/hooks/useEmailValidator'
import { disableScroll, enableScroll, getBase64Image, toast } from '@qtc-repo/common/utils'
import { upsertDetails, verifyEmail } from '../lib/utils'
import { parse } from 'postcode'
import { isMobile, isTablet, mobileModel, mobileVendor } from 'react-device-detect'
import { RealtimeDataType, useRealtimeContext } from './RealtimeContext'
import useDeepCompareEffect from '@/hooks/useDeepCompareEffect'
import { Url } from 'next/dist/shared/lib/router/router'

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
}
export const ClaimLogicContext = createContext({} as ClaimLogicContextType)

const parseDataAsArray = (data: any) => {
  try {
    const parsedData = JSON.parse(data)
    return Array.isArray(parsedData) ? parsedData : []
  } catch (error) {
    return []
  }
}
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
  } = useSystemValues()
  const { ValidateEmail } = useEmailValidator()
  const { joinRoom, channel, sendData, isEmitting, setIsEmitting, onQRScanned, removeChannel } = useRealtimeContext()

  const router = useRouter()
  useEffect(() => {
    setStep(props.initStep)
  }, [])

  useEffect(() => {
    setReady(startClaim)
  }, [startClaim, setReady])
  useEffect(() => {
    if (!router.isReady) return
    if (router.query.c && props.link_code) {
      localStorage.clear()
    }
    ;(async () => {
      // disable auto brand switching
      // const minutes = new Date().getMinutes()
      // const brand = Math.floor(minutes / 10) % 2
      // setBrand(brand)
      if (!props.link_code) {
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
      // const currentHour = new Date().getHours();
      // const brand = Number(currentHour > 12);
      setUserIp(userIp)
      if (props.link_code && props.data) {
        await getPrevData(props.data)
        setDetailsChecked(true)
        await upsertDetails({
          link_code: props.link_code,
          user_ip: userIp,
        })
      }
      setInit(false)
    })()
    //eslint-disable-next-line
  }, [router.isReady])

  useEffect(() => {
    if (!localStorage.getItem('usr_data')) {
      setShowBackdrop(false)
    }
    if (init) {
      disableScroll()
      return
    }
    setTimeout(() => {
      if (!props.joinedWithQR) {
        const nextStep = getNextStep() === STEP.EMAIL_VERIFICATION ? getNextStep() - 1 : getNextStep()
        setStep(nextStep) // go back to contacts page on refresh if next step is email verification page'
        setStartClaim(nextStep > STEP.INIT)
      }
      setTimeout(() => {
        setShowBackdrop(false)
        enableScroll()
      }, 0)
    }, 0)

    //eslint-disable-next-line
  }, [init])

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

  const push = async (url: Url, as?: Url, options?: any) => {
    startTransition(async () => {
      setRouteLoading(true)
      await router.push(url, as, options)
      setRouteLoading(false)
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
    setStep(Math.max(STEP.EMPLOYMENT_STATUS, getNextStep()))
  }, [router, setStep, setStartClaim])

  const getPrevData = async (data: DBData) => {
    if (!data) {
      return
    }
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
        } else if (newStep === STEP.EMAIL_VERIFICATION && userData.email_verified) {
          newStep = STEP.CONTACT
        }
        return newStep
      })
    }
  }, [userData, editingSummary, setEditingSummary, router, step])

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
      }}
    >
      {children}
    </ClaimLogicContext.Provider>
  )
}
