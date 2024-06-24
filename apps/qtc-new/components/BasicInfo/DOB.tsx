import { SectionIds, STEP, ToastError } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import { toast } from 'sonner'
import DatePicker from '@qtc-repo/ui/components/DatePicker/DatePicker'
import pick from 'lodash/pick'

const DOB = () => {
  const { userData, firstEvents, setStepValid, handleFormChange } = useSystemValues()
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
          }
          setStepValid(s => ({
            ...s,
            [STEP?.DOB]: !error,
          }))
        }}
        value={pick(userData, ['day', 'month', 'year'])}
      />
    </div>
  )
}

export default DOB
