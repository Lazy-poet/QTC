import { EmploymentStatus, Earnings, STEP, ToastError, SectionIds } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import Radio from '@qtc-repo/ui/components/Radio/Radio'
import RadioGroup from '@qtc-repo/ui/components/Radio/RadioGroup'
import { clickDomBtn, scrollToTop } from '@qtc-repo/common/utils'

const Income = () => {
  const { userData, firstEvents, setStepValid } = useSystemValues()

  const should_proceed = !!userData.earnings?.length
  useEffect(() => {
    setStepValid(prev => ({ ...prev, [STEP.EARNINGS]: should_proceed }))
    //eslint-disable-next-line
  }, [should_proceed])

  return (
    <div className="grid gap-[40px] sm:grid-cols-2">
      <EarningsSection />
    </div>
  )
}

const EarningsSection = () => {
  const { userData, firstEvents, step } = useSystemValues()
  const earningsInputRef = useRef<HTMLDivElement>(null)
  const show = userData.employment_status && userData.employment_status !== EmploymentStatus.UNEMPLOYED

  const scroll = () => {
    if (earningsInputRef.current) {
      const top = earningsInputRef.current.getBoundingClientRect().top
      scrollToTop(top)
    }
  }
  useEffect(() => {
    if (userData.earnings?.length) {
      toast.dismiss(ToastError.EARNINGS)
    }
  }, [userData.earnings])

  return (
    <div className={`sm:col-span-2 ${show ? 'block' : 'hidden'}`}>
      <RadioGroup
        ref={earningsInputRef}
        id={SectionIds.EARNINGS}
        success={!!userData.earnings}
        error={!firstEvents.earnings && !userData.earnings}
        label="How much did you earn?"
        helper={
          !(firstEvents.earnings || !!userData.earnings) ? (
            <InputHelper text={'Please select your annual income'} error />
          ) : null
        }
      >
        <EarningsRadioInput
          value={Earnings.LessThan12570}
          earnings={userData.earnings}
          id="bordered-radio-1"
          firstEvent={firstEvents.earnings}
        />
        <EarningsRadioInput
          value={Earnings.Between12571And50270}
          earnings={userData.earnings}
          id="bordered-radio-2"
          firstEvent={firstEvents.earnings}
        />
        <EarningsRadioInput
          value={Earnings.MoreThan50271}
          earnings={userData.earnings}
          id="bordered-radio-3"
          firstEvent={firstEvents.earnings}
        />
      </RadioGroup>
    </div>
  )
}

const EarningsRadioInput: React.FC<{
  value: Earnings
  earnings: Earnings
  id: string
  firstEvent: boolean
}> = ({ earnings, value, id, firstEvent }) => {
  const { handleFormChange, nextButtonRef } = useSystemValues()

  return (
    <Radio
      checked={earnings === value}
      error={!firstEvent && !earnings}
      id={id}
      label={value}
      name="earnings"
      onChange={() => {
        handleFormChange('earnings', value)
        setTimeout(() => clickDomBtn(`btnNext-${STEP.EARNINGS}`), 100)
      }}
    />
  )
}
export default Income
