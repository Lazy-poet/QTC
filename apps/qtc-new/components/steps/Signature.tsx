import { useEffect, useRef } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { toast } from 'sonner'
import { STEP, ToastError } from '@qtc-repo/common/constants'
import SignatureBox from '@qtc-repo/ui/components/SignatureBox/SignatureBox'

const Signature = () => {
  const canvasRef = useRef<SignatureCanvas>(null)
  const { theme } = useThemeContext()

  const { userData, firstEvents, handleFormChange, setStepValid } = useSystemValues()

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
  )
}

export default Signature
