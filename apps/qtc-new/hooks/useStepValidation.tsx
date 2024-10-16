import { useSystemValues } from '@/contexts/ValueContext'
import { FieldValidation, STEP, ToastError } from '@qtc-repo/common/constants'
import { isObjectFilled, validateRefund } from '@qtc-repo/common/utils'
import { isValid } from 'postcode'
import { useEffect } from 'react'
import { toast } from 'sonner'

const isNino = require('is-national-insurance-number')

const useStepValidation = () => {
  const {
    setStepValid,
    setFieldValid,
    userData,
    detailsChecked,
    fieldValid,
    refunds,
    payoutDone,
    selectedAddress,
    useManualAddr,
    manualAddr,
  } = useSystemValues()
  const postCode = useManualAddr ? manualAddr.postCode : userData.postCode

  const should_proceed = {
    [STEP.EMPLOYMENT_STATUS]: !!userData.employment_status,
    [STEP.EARNINGS]: !!userData.earnings?.length,
    [STEP.CONTACT]:
      fieldValid[FieldValidation.FIRST_NAME] &&
      fieldValid[FieldValidation.LAST_NAME] &&
      fieldValid[FieldValidation.PHONE] &&
      fieldValid[FieldValidation.EMAIL] &&
      detailsChecked,
    [STEP.REFUNDS]: refunds.every(refund => validateRefund(refund) && payoutDone),
    [STEP.ADDRESS]:
      !!selectedAddress ||
      (!!postCode &&
        isValid(postCode) &&
        (useManualAddr ? isObjectFilled(manualAddr, ['postCode', 'addressLine1', 'townOrCity']) : !!userData.address)),
    [STEP.INSURANCE]: !!(userData.insurance && isNino(userData.insurance.replace(/-/g, ''))),
  }

  useEffect(() => {
    setStepValid(prev => ({ ...prev, [STEP.INSURANCE]: should_proceed[STEP.INSURANCE] }))
    if (should_proceed[STEP.INSURANCE]) {
      toast.dismiss(ToastError.INSURANCE)
    }
    //eslint-disable-next-line
  }, [should_proceed[STEP.INSURANCE]])

  const signatureData = userData.signatureData
  useEffect(() => {
    setStepValid(prev => ({ ...prev, [STEP.SIGNATURE]: !!signatureData }))
  }, [signatureData])

  const handleDOBFieldError = (error: boolean) => {
    if (!error) {
      toast.dismiss(ToastError.DOB)
    }
    setStepValid(s => ({
      ...s,
      [STEP.DOB]: !error,
    }))
    setFieldValid(s => ({
      ...s,
      [FieldValidation.DOB]: !error,
    }))
  }

  useEffect(() => {
    setStepValid(prev => ({ ...prev, [STEP.ADDRESS]: should_proceed[STEP.ADDRESS] }))
    // eslint-disable-next-line
  }, [should_proceed[STEP.ADDRESS]])

  useEffect(() => {
    setFieldValid(prev => ({ ...prev, [FieldValidation.EmploymentStatus]: should_proceed[STEP.EMPLOYMENT_STATUS] }))
    setStepValid(prev => ({ ...prev, [STEP.EMPLOYMENT_STATUS]: should_proceed[STEP.EMPLOYMENT_STATUS] }))
    //eslint-disable-next-line
  }, [should_proceed[STEP.EMPLOYMENT_STATUS]])

  useEffect(() => {
    setStepValid(prev => ({ ...prev, [STEP.EARNINGS]: should_proceed[STEP.EARNINGS] }))
    setStepValid(prev => ({ ...prev, [STEP.EARNINGS]: should_proceed[STEP.EARNINGS] }))

    //eslint-disable-next-line
  }, [should_proceed[STEP.EARNINGS]])

  useEffect(() => {
    setStepValid(prev => ({ ...prev, [STEP.CONTACT]: should_proceed[STEP.CONTACT] }))
    //eslint-disable-next-line
  }, [should_proceed[STEP.CONTACT]])

  useEffect(() => {
    setStepValid(prevState => ({
      ...prevState,
      [STEP.REFUNDS]: should_proceed[STEP.REFUNDS],
      [STEP.SUMMARY]: should_proceed[STEP.REFUNDS],
    }))
    //eslint-disable-next-line
  }, [should_proceed[STEP.REFUNDS]])
  useEffect(() => {
    if (payoutDone) {
      toast.dismiss(`payout-done-toast`)
    }
    localStorage.setItem('payout_done', JSON.stringify(payoutDone))
  }, [payoutDone])

  useEffect(() => {
    setStepValid(prevState => ({ ...prevState, [STEP.EMAIL_VERIFICATION]: userData.email_verified }))
  }, [userData])
  return { handleDOBFieldError }
}

export default useStepValidation
