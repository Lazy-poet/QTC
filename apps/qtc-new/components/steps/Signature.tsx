import { useEffect, useRef } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { toast } from 'sonner'
import { PDFTYPE, STEP, ToastError } from '@qtc-repo/common/constants'
import SignatureBox from '@qtc-repo/ui/components/SignatureBox/SignatureBox'

const Signature = () => {
  const { theme } = useThemeContext()

  const { userData, firstEvents, handleFormChange, setStepValid, openPdf } = useSystemValues()

  useEffect(() => {
    const signatureData = userData.signatureData
    setStepValid(prev => ({ ...prev, [STEP.SIGNATURE]: !!signatureData }))
  }, [userData.signatureData])

  useEffect(() => {
    if (!firstEvents.signatureData && userData.signatureData) {
      toast.dismiss(ToastError.SIGNATURE)
    }
  }, [firstEvents, userData.signatureData])

  return (
    <>
      <SignatureBox
        label={'Please draw your signature below'}
        success={!!userData.signatureData}
        error={!firstEvents.signatureData && !userData.signatureData}
        theme={theme}
        onChange={data => handleFormChange('signatureData', data)}
        value={userData.signatureData}
        username={`${userData.firstName} ${userData.lastName}`}
        helper={
          <>
            {' '}
            {firstEvents.signatureData || userData.signatureData ? (
              <InputHelper text='Please ensure your signature is accurate. You can start again by pressing "Clear"' />
            ) : (
              <InputHelper text="Please sign in the box above" error />
            )}
          </>
        }
      />
      <div className="mt-10 flex flex-col gap-2 border-gray-300 bg-gray-50 p-5 dark:border-gray-500 dark:bg-gray-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">What are you signing;</h2>
        <ul className="list-inside list-disc space-y-5 text-gray-500 dark:text-gray-400 text-lg">
          <li>
            <span className="inline font-semibold">
              <span className="cursor-pointer hover:underline" onClick={() => openPdf(PDFTYPE.AUTHORIZE_AGENT_648)}>
                64-8
              </span>{' '}
              Authorising Agent Form:{' '}
            </span>
            Allows HMRC to discuss and disclose information with us relating to your claim and tax records
          </li>
          <li>
            <span className="inline font-semibold">
              {' '}
              <span className="cursor-pointer hover:underline" onClick={() => openPdf(PDFTYPE.R40)}>
                R40
              </span>{' '}
              claims a repayment of tax deducted from interest:{' '}
            </span>
            This is the claim form that will be submitted on your behalf and includes your appointment of nominee
          </li>
        </ul>
      </div>
    </>
  )
}

export default Signature
