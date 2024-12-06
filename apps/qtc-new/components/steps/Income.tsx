import { EmploymentStatus, Earnings, STEP, ToastError, SectionIds } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import Radio from '@qtc-repo/ui/components/Radio/Radio'
import RadioGroup from '@qtc-repo/ui/components/Radio/RadioGroup'
import { clickDomBtn, scrollToTop } from '@qtc-repo/common/utils'

const Income = () => {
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
        label="How much do you earn?"
        helper={
          userData.earnings === Earnings.MoreThan150000 ? (
            <InputHelper text={'Sorry you are not eligible'} error />
          ) : !(firstEvents.earnings || !!userData.earnings) ? (
            <InputHelper text={'Please select your annual income'} error />
          ) : null
        }
      >
        <EarningsRadioInput value={Earnings.LessThan12570} earnings={userData.earnings} id="bordered-radio-1" />
        <EarningsRadioInput value={Earnings.Between12571And50270} earnings={userData.earnings} id="bordered-radio-2" />
        <EarningsRadioInput value={Earnings.Between50271And150000} earnings={userData.earnings} id="bordered-radio-3" />
        <EarningsRadioInput value={Earnings.MoreThan150000} earnings={userData.earnings} id="bordered-radio-4" />
      </RadioGroup>
    </div>
  )
}

const EarningsRadioInput: React.FC<{
  value: Earnings
  earnings: Earnings
  id: string
}> = ({ earnings, value, id }) => {
  const { handleFormChange, firstEvents } = useSystemValues()
  const firstEvent = firstEvents.earnings
  const checked = earnings === value
  return (
    <Radio
      checked={checked}
      error={(!firstEvent && !earnings) || (checked && earnings === Earnings.MoreThan150000)}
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
