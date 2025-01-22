import { EmploymentStatus, SectionIds, STEP, ToastError } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import RadioGroup from '@qtc-repo/ui/components/Radio/RadioGroup'
import { clickDomBtn } from '@qtc-repo/common/utils'
import { useEffect } from 'react'
import { toast } from 'sonner'

const Employment = () => {
  const { userData, firstEvents, handleFormChange } = useSystemValues()
  useEffect(() => {
    if (userData.employment_status?.length) {
      toast.dismiss(ToastError.EmploymentStatus)
    }
  }, [userData.employment_status])
  return (
    <div className="grid gap-[40px] sm:grid-cols-2">
      <RadioGroup
        id={SectionIds.EMPLOYMENT_STATUS}
        value={userData.employment_status}
        error={!firstEvents.employment_status && !userData.employment_status}
        label="What was your employment status?"
        helper={
          !(firstEvents.employment_status || !!userData.employment_status) ? (
            <InputHelper text={'Please select your employment status'} error />
          ) : null
        }
        onChange={e => {
          handleFormChange('employment_status', e)
          setTimeout(() => clickDomBtn(`btnNext-${STEP.EMPLOYMENT_STATUS}`), 100)
        }}
        options={[
          { label: EmploymentStatus.EMPLOYED, value: EmploymentStatus.EMPLOYED },
          { label: EmploymentStatus.SELF_EMPLOYED, value: EmploymentStatus.SELF_EMPLOYED },
          { label: EmploymentStatus.UNEMPLOYED, value: EmploymentStatus.UNEMPLOYED },
          { label: EmploymentStatus.RETIRED, value: EmploymentStatus.RETIRED },
        ]}
      />
    </div>
  )
}
export default Employment
