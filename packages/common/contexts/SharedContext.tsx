'use client'
import {
  Brands,
  DBData,
  Earnings,
  EmploymentStatus,
  FieldValidation,
  FirstEvents,
  LendersData,
  ManualAddr,
  PageProps,
  PDFTYPE,
  REFUNDS,
  SectionIds,
  STEP,
  UserData,
} from '../constants'
import React, {
  createContext,
  Dispatch,
  RefObject,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { getElementTop as getTop, scrollToTop, validateRefund, validateRefundWithoutDocs } from '../utils'
import useViewportSize from '../hooks/useViewportSize'
import { useUser } from '@clerk/nextjs'
import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import { debounce } from 'lodash'

const useValue = (props: PageProps) => {
  const router = useRouter()

  const [checkedYears, setCheckedYears] = useState<string[]>([])
  const [claimValue, setClaimValue] = useState<number>(0)
  const [showPulse, setShowPulse] = useState<boolean>(false)
  const [addressList, setAddressList] = useState([] as object[])
  const [linkCode, setLinkCode] = useState<string | null>(null)
  const [dbData, setDbData] = useState({} as DBData)
  const [userEmail, setUserEmail] = useState<any>(null)
  const [userPhone, setUserPhone] = useState<any>(null)
  const [userIp, setUserIp] = useState<string>('')
  const [open, setOpen] = useState<boolean>(false)
  const [fileURL, setFileURL] = useState<PDFTYPE | null>(null)
  const [ready, setReady] = useState(false)
  const [showLoadingPage, setShowLoadingPage] = useState(false)
  const [signatureTermsChecked, setSignatureTermsChecked] = useState(true)
  const titleRef = useRef<HTMLDivElement>(null)
  const nextButtonRef = useRef<HTMLButtonElement>(null)
  const [step, setStep] = useState<STEP>(props.initStep)
  const [utmParams, setUtmParams] = useState({} as Record<string, string>)
  const [device, setDevice] = useState('')
  const [selectedAddress, setSelectedAddress] = useState('')
  const [useAutoComplete, setUseAutoComplete] = useState(false)
  const [showBanner, setShowBanner] = React.useState(true)
  const [currentStepHeight, setCurrentStepHeight] = useState(700)
  const [emailValidation, setEmailValidation] = useState<Record<'loading' | 'isValid' | 'proceed', boolean>>({
    loading: false,
    isValid: false,
    proceed: false,
  })
  const [summaryConfirmed, setSummaryConfirmed] = useState(false)
  const [stepLoading, setStepLoading] = useState(false)
  const [nextBtnClicked, setNextBtnClicked] = useState(false)
  const [showAuthPage, setShowAuthPage] = useState(false)
  const [refunds, setRefunds] = useState<REFUNDS>([
    {
      lender: '',
      year: '',
      amount: '',
      tax_deduction: '',
      id: '',
      firstEvent: {
        lender: true,
        year: true,
        amount: true,
        tax_deduction: true,
        documents: true,
        id: true,
      },
    },
  ])
  const [brand, setBrand] = useState<Brands | null>(Brands.ACG)
  const [lendersData, setLendersData] = useState<LendersData>({
    selectedLenders: [],
    firstEvent: true,
  })
  const [tableMenuPosition, setTableMenuPosition] = useState({
    x: 0,
    y: 0,
    show: false,
    id: '',
  })
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    postCode: '',
    address: '',
    phone: '',
    day: '',
    month: '',
    year: '',
    signatureData: '',
    earnings: '' as Earnings,
    insurance: '',
    amount: '',
    email_verified: false,
    employment_status: '' as EmploymentStatus,
  } as UserData)
  const [firstEvents, setFirstEvents] = useState({
    firstName: true,
    lastName: true,
    email: true,
    postCode: true,
    address: true,
    phone: true,
    day: true,
    month: true,
    year: true,
    earnings: true,
    signatureData: true,
    insurance: true,
    amount: true,
    signatureTermsChecked: true,
    addressLine1: true,
    townOrCity: true,
    employment_status: true,
    lendersData: true,
    otherLender: true,
    summary: true,
    details: true,
    refunds: true,
  })
  const [manualAddr, setManualAddr] = useState({
    addressLine1: '',
    addressLine2: '',
    townOrCity: '',
    postCode: '',
  } as ManualAddr)
  const [detailsChecked, setDetailsChecked] = useState(false)
  const [stepValid, setStepValid] = useState({} as Record<STEP, boolean>)
  const [fieldValid, setFieldValid] = useState({} as Record<FieldValidation, boolean>)
  const [useManualAddr, setUseManualAddr] = useState(false)
  const [taxYears, setTaxYears] = useState<any>({
    firstEvents: {
      APR062018_APR052019: true,
      APR062019_APR052020: true,
      APR062020_APR052021: true,
      APR062021_APR052022: true,
    },
    tax_years: {},
  })
  const [editingSummary, setEditingSummary] = useState(false)
  const [payoutDone, setPayoutDone] = useState(false)
  const [showBackdrop, setShowBackdrop] = useState(true)
  const [submittingClaims, setSubmittingClaims] = useState(false)
  const { user, isSignedIn } = useUser()
  const [lendersOptions, setLendersOptions] = useState([
    'Abbey National',
    'Alliance & Leicester',
    'Barclays',
    'Bank of Scotland',
    'Barclaycard',
    'Black Horse',
    'Capital One',
    'Clydesdale Bank',
    'Egg',
    'Halifax',
    'HSBC',
    'Lloyds Bank',
    'M&S',
    'MBNA',
    'Mint',
    'Nationwide',
    'NatWest',
    'Northern Rock',
    'RBS',
    'Santander',
    'The Co-operative',
    'Yorkshire Bank',
  ])
  const searchParams = useSearchParams()

  useEffect(() => {
    let utmParams: any = {}
    if (!searchParams) return
    searchParams.forEach((value, key) => {
      if (key.startsWith('utm_')) {
        utmParams[key] = value
      }
      if (key === 's') {
        utmParams['utm_source'] = value
      }
      if (key === 'open-pdf') {
        openPdf(value as unknown as PDFTYPE)
      }
    })

    setUtmParams(utmParams)
  }, [searchParams])

  const isMobile = useViewportSize().width < 480

  useEffect(() => {
    step === STEP.INIT && setShowAuthPage(false)
  }, [step])
  const scrollToIncompleteSection = (opts?: { defaultStep?: STEP; validateWithDocs?: boolean }) => {
    const getElementTop = (id: string) => {
      return getTop(id) - (isMobile ? 120 : 0)
    }
    const defaultStep = opts?.defaultStep
    const validateWithDocs = !!opts?.validateWithDocs
    let switchStep = defaultStep ?? step
    switch (switchStep) {
      case STEP.EARNINGS:
        if (!userData.employment_status) {
          scrollToTop()
        } else if (!userData.earnings) {
          scrollToTop(getElementTop(SectionIds.EARNINGS))
        }
        break
      case STEP.REFUNDS:
        for (const refund of refunds) {
          const validator = validateWithDocs ? validateRefund : validateRefundWithoutDocs
          if (!validator(refund)) {
            scrollToTop(getElementTop(refund.id))
            break
          }
        }
        break
      case STEP.CONTACT:
        const { firstName, lastName, email, phone, address, day, month, year } = userData
        if (!firstName || !lastName) {
          if (brand === Brands.QTC) scrollToTop(getElementTop(SectionIds.NAME))
          // } else if (!phone) {
          //   scrollToTop(getElementTop(SectionIds.PHONE))
        } else if (!address) {
          scrollToTop(getElementTop(SectionIds.ADDRESS))
        } else if (!detailsChecked) {
          scrollToTop(getElementTop(SectionIds.CONTACT_CONFIRM))
        }
        break
      case STEP.SUMMARY:
        if (!summaryConfirmed) {
          scrollToTop(getElementTop(SectionIds.SUMMARY_CONFIRM))
        }
        break
      default:
        scrollToTop()
    }
  }
  const catchError = (_e: any) => {
    // Bugsnag.notify(new Error(e.message), function (event) {
    //   event.severity = "error";
    //   event.context = "Step Error";
    //   event.addMetadata("step", { step: Object.keys(STEP)[step] });
    // });
  }
  const openPdf = (path: PDFTYPE) => {
    setFileURL(path)
  }
  const debouncedSaveToLocalStorage = debounce((data: any, key: string) => {
    localStorage.setItem(key, JSON.stringify(data))
  }, 300)
  const handleFormChange = useCallback(
    (key: string, value: string) => {
      setUserData(prev => {
        const newData = {
          ...prev,
          [key]: value,
        }
        localStorage.setItem('usr_data', JSON.stringify(newData))
        return newData
      })

      setFirstEvents(prev => ({
        ...prev,
        [key]: false,
      }))
      debouncedSaveToLocalStorage(stepValid, 'step_valid')
      return () => {
        debouncedSaveToLocalStorage.cancel()
      }
    },
    [debouncedSaveToLocalStorage, stepValid]
  )
  const checkStepCompleteness = (step: STEP) => {
    switch (step) {
      case STEP.INIT:
        return true
      case STEP.EARNINGS:
        return stepValid[STEP.EARNINGS] || userData.employment_status === EmploymentStatus.UNEMPLOYED
      case STEP.EMPLOYMENT_STATUS:
        return stepValid[STEP.EMPLOYMENT_STATUS]
      case STEP.CONTACT:
        return stepValid[STEP.CONTACT]
      case STEP.REFUNDS:
        return stepValid[STEP.REFUNDS]
      case STEP.ADDRESS:
        return stepValid[STEP.ADDRESS]
      case STEP.DOB:
        return !!(userData.day && userData.month && userData.year)
      case STEP.INSURANCE:
        return stepValid[STEP.INSURANCE]
      default:
        return false
    }
  }
  const getNextStep = () => {
    let i = step
    while (i < Object.keys(STEP).length * 0.5) {
      if (i === STEP.EMPLOYMENT_STATUS) {
        if (userData.employment_status === EmploymentStatus.UNEMPLOYED) {
          i++
          if (user) i++ // jump to contact step if authenticated
          continue
        }
      }

      if (!checkStepCompleteness(i)) {
        break
      }

      if (i + 1 === STEP.AUTH && (user || isSignedIn)) {
        i++
      }
      i++
    }
    return i
  }

  return {
    scrollToIncompleteSection,
    checkedYears,
    setCheckedYears,
    taxYears,
    setTaxYears,
    showPulse,
    setShowPulse,
    addressList,
    setAddressList,
    claimValue,
    setClaimValue,
    linkCode,
    setLinkCode,
    dbData,
    setDbData,
    userEmail,
    setUserEmail,
    userIp,
    setUserIp,
    userPhone,
    setUserPhone,
    fileURL,
    setFileURL,
    open,
    setOpen,
    openPdf,
    ready,
    setReady,
    userData,
    setUserData,
    firstEvents,
    setFirstEvents,
    showLoadingPage,
    setShowLoadingPage,
    handleFormChange,
    signatureTermsChecked,
    setSignatureTermsChecked,
    titleRef,
    step,
    setStep,
    catchError,
    utmParams,
    setUtmParams,
    device,
    setDevice,
    manualAddr,
    setManualAddr,
    useManualAddr,
    setUseManualAddr,
    selectedAddress,
    setSelectedAddress,
    getNextStep,
    useAutoComplete,
    setUseAutoComplete,
    showBanner,
    setShowBanner,
    currentStepHeight,
    setCurrentStepHeight,
    nextButtonRef,
    emailValidation,
    setEmailValidation,
    stepLoading,
    setStepLoading,
    refunds,
    setRefunds,
    lendersData,
    setLendersData,
    summaryConfirmed,
    setSummaryConfirmed,
    brand,
    setBrand,
    detailsChecked,
    setDetailsChecked,
    stepValid,
    setStepValid,
    fieldValid,
    setFieldValid,
    editingSummary,
    setEditingSummary,
    tableMenuPosition,
    setTableMenuPosition,
    payoutDone,
    setPayoutDone,
    submittingClaims,
    setSubmittingClaims,
    showBackdrop,
    setShowBackdrop,
    nextBtnClicked,
    setNextBtnClicked,
    lendersOptions,
    setLendersOptions,
    showAuthPage,
    setShowAuthPage,
  }
}

export interface SharedValue {
  openPdf: (path: PDFTYPE) => void
  showPulse: boolean
  setShowPulse: Dispatch<SetStateAction<boolean>>
  claimValue: number
  setClaimValue: Dispatch<SetStateAction<number>>
  taxYears: {
    firstEvents: {
      APR062018_APR052019: boolean
      APR062019_APR052020: boolean
      APR062020_APR052021: boolean
      APR062021_APR052022: boolean
    }
    tax_years: Record<string, string>
  }
  setTaxYears: Dispatch<SetStateAction<{ [x: string]: any }>>
  addressList: Record<string, any>[]
  setAddressList: Dispatch<SetStateAction<Record<string, any>[]>>
  linkCode: string | null
  setLinkCode: Dispatch<SetStateAction<string | null>>
  dbData: DBData
  setDbData: Dispatch<SetStateAction<DBData>>
  userEmail: string
  setUserEmail: Dispatch<SetStateAction<string>>
  userPhone: string
  setUserPhone: Dispatch<SetStateAction<string>>
  userIp: string
  setUserIp: Dispatch<SetStateAction<string>>
  fileURL: PDFTYPE | null
  setFileURL: Dispatch<SetStateAction<PDFTYPE | null>>
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  ready: boolean
  setReady: Dispatch<SetStateAction<boolean>>
  userData: UserData
  setUserData: Dispatch<SetStateAction<UserData>>
  manualAddr: ManualAddr
  setManualAddr: Dispatch<SetStateAction<ManualAddr>>
  firstEvents: FirstEvents
  setFirstEvents: Dispatch<SetStateAction<FirstEvents>>
  showLoadingPage: boolean
  setShowLoadingPage: Dispatch<SetStateAction<boolean>>
  signatureTermsChecked: boolean
  setSignatureTermsChecked: Dispatch<SetStateAction<boolean>>
  handleFormChange: (key: string, value: string) => void
  titleRef: RefObject<HTMLDivElement>
  nextButtonRef: RefObject<HTMLButtonElement>
  step: STEP
  setStep: Dispatch<SetStateAction<STEP>>
  catchError: (e: any) => void
  utmParams: Record<string, string>
  setUtmParams: Dispatch<SetStateAction<Record<string, string>>>
  device: string
  setDevice: Dispatch<SetStateAction<string>>
  selectedAddress: string
  setSelectedAddress: Dispatch<SetStateAction<string>>
  useManualAddr: boolean
  setUseManualAddr: Dispatch<SetStateAction<boolean>>
  useAutoComplete: boolean
  setUseAutoComplete: Dispatch<SetStateAction<boolean>>
  getNextStep: () => STEP
  scrollToIncompleteSection: (opts?: { validateWithDocs?: boolean; defaultStep: STEP }) => void
  showBanner: boolean
  setShowBanner: Dispatch<SetStateAction<boolean>>
  stepLoading: boolean
  setStepLoading: Dispatch<SetStateAction<boolean>>
  currentStepHeight: number
  setCurrentStepHeight: Dispatch<SetStateAction<number>>
  emailValidation: Record<'loading' | 'isValid' | 'proceed', boolean>
  setEmailValidation: Dispatch<SetStateAction<Record<string, boolean>>>
  refunds: REFUNDS
  setRefunds: Dispatch<SetStateAction<REFUNDS>>
  lendersData: LendersData
  setLendersData: Dispatch<SetStateAction<LendersData>>
  summaryConfirmed: boolean
  setSummaryConfirmed: Dispatch<SetStateAction<boolean>>
  setBrand: Dispatch<SetStateAction<Brands | null>>
  brand: Brands | null
  setDetailsChecked: Dispatch<SetStateAction<boolean>>
  detailsChecked: boolean
  stepValid: Record<STEP, boolean>
  setStepValid: Dispatch<SetStateAction<Record<STEP, boolean>>>
  fieldValid: Record<FieldValidation, boolean>
  setFieldValid: Dispatch<SetStateAction<Record<FieldValidation, boolean>>>
  editingSummary: boolean
  setEditingSummary: Dispatch<SetStateAction<boolean>>
  tableMenuPosition: { x: number; y: number; show: boolean; id: string }
  setTableMenuPosition: Dispatch<SetStateAction<{ x: number; y: number; show: boolean; id: string }>>
  payoutDone: boolean
  setPayoutDone: Dispatch<SetStateAction<boolean>>
  showBackdrop: boolean
  setShowBackdrop: Dispatch<SetStateAction<boolean>>
  submittingClaims: boolean
  setSubmittingClaims: Dispatch<SetStateAction<boolean>>
  nextBtnClicked: boolean
  setNextBtnClicked: Dispatch<SetStateAction<boolean>>
  showAuthPage: boolean
  setShowAuthPage: Dispatch<SetStateAction<boolean>>
  pageProps: PageProps
  lendersOptions: string[]
  setLendersOptions: Dispatch<SetStateAction<string[]>>
}
export const SharedValueContext = createContext({} as SharedValue)

export const SharedValueProvider = ({ children, props }: React.PropsWithChildren & { props: PageProps }) => {
  const value = useValue(props)
  return <SharedValueContext.Provider value={{ ...value, pageProps: props }}>{children}</SharedValueContext.Provider>
}

export const useSystemValues = () => useContext(SharedValueContext)
