import { SectionIds, STEP, ToastError } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import { toast } from 'sonner'
import pick from 'lodash/pick'
import dynamic from 'next/dynamic'

const DatePicker = dynamic(() => import('@qtc-repo/ui/components/DatePicker/DatePicker'), {})

const DOB = () => {
  const { userData, firstEvents, setStepValid, stepValid, handleFormChange } = useSystemValues()

  const handleUpdateStepValid = (isValid: boolean) => {
    setStepValid(s => ({
      ...s,
      [STEP?.DOB]: isValid,
    }))
  }

  return (
    <div className=" form-group w-full sm:col-span-2" id={SectionIds?.DOB}>
      <DatePicker
        firstEvents={pick(firstEvents, ['day', 'month', 'year'])}
        handleFormChange={handleFormChange}
        maxYear={2010}
        minYear={1923}
        handleFieldError={error => {
          if (!error) {
            toast.dismiss(ToastError.DOB)

            // In case of no error step valid should be true..
            if (stepValid[STEP?.DOB] === false) {
              handleUpdateStepValid(!error)
            }
          }
          // In case of any error step valid should be false.
          if (stepValid[STEP?.DOB] === true && error) {
            handleUpdateStepValid(!error)
          }
        }}
        value={pick(userData, ['day', 'month', 'year'])}
      />
    </div>
  )
}

export default DOB
