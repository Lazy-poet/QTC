import { FieldValidation, SectionIds, STEP, ToastError } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import { toast } from 'sonner'
import pick from 'lodash/pick'
import dynamic from 'next/dynamic'
import useStepValidation from '@/hooks/useStepValidation'

const DateField = dynamic(() => import('@qtc-repo/ui/components/DateField/DateField'), {})

const DOB = () => {
  const { userData, firstEvents, setFieldValid, handleFormChange, setStepValid } = useSystemValues()
  const { handleDOBFieldError } = useStepValidation()
  return (
    <div className=" form-group w-full sm:col-span-2" id={SectionIds?.DOB}>
      <DateField
        firstEvents={pick(firstEvents, ['day', 'month', 'year'])}
        onChange={handleFormChange}
        maxYear={2005}
        minYear={1923}
        handleFieldError={handleDOBFieldError}
        value={pick(userData, ['day', 'month', 'year'])}
      />
    </div>
  )
}

export default DOB
