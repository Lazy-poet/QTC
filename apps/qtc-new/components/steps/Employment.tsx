import { EmploymentStatus, SectionIds, STEP } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import Radio from '@qtc-repo/ui/components/Radio/Radio'
import RadioGroup from '@qtc-repo/ui/components/Radio/RadioGroup'
import { clickDomBtn } from '@qtc-repo/common/utils'

const Employment = () => {
  const { userData, firstEvents } = useSystemValues()

  return (
    <div className="grid gap-[40px] sm:grid-cols-2">
      <RadioGroup
        id={SectionIds.EMPLOYMENT_STATUS}
        success={!!userData.employment_status}
        error={!firstEvents.employment_status && !userData.employment_status}
        label="What was your employment status?"
        helper={
          !(firstEvents.employment_status || !!userData.employment_status) ? (
            <InputHelper text={'Please select your employment status'} error />
          ) : null
        }
      >
        <EmploymentRadioInput
          value={EmploymentStatus.EMPLOYED}
          status={userData.employment_status}
          id="employment-status-1"
          firstEvent={firstEvents.employment_status}
        />
        <EmploymentRadioInput
          value={EmploymentStatus.SELF_EMPLOYED}
          status={userData.employment_status}
          id="employment-status-2"
          firstEvent={firstEvents.employment_status}
        />
        <EmploymentRadioInput
          value={EmploymentStatus.UNEMPLOYED}
          status={userData.employment_status}
          id="employment-status-3"
          firstEvent={firstEvents.employment_status}
        />
        <EmploymentRadioInput
          value={EmploymentStatus.RETIRED}
          status={userData.employment_status}
          id="employment-status-4"
          firstEvent={firstEvents.employment_status}
        />
      </RadioGroup>
    </div>
  )
}

const EmploymentRadioInput: React.FC<{
  value: string
  status: EmploymentStatus
  id: string
  firstEvent: boolean
}> = ({ status, value, id, firstEvent }) => {
  const { handleFormChange, nextButtonRef } = useSystemValues()

  return (
    <Radio
      checked={status === value}
      error={!firstEvent && !status}
      id={id}
      label={value}
      name="employment_status"
      onChange={() => {
        handleFormChange('employment_status', value)
        setTimeout(() => clickDomBtn(`btnNext-${STEP.EMPLOYMENT_STATUS}`), 100)
      }}
    />
  )
}
export default Employment
