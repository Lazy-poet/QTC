import { EmploymentStatus, Earnings, STEP, ToastError, SectionIds } from '@qtc-repo/common/constants'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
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
  const { userData, firstEvents, handleFormChange } = useSystemValues()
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
        value={userData.earnings}
        error={!firstEvents.earnings && (!userData.earnings || userData.earnings === Earnings.MoreThan150000)}
        label="How much do you earn?"
        helper={
          userData.earnings === Earnings.MoreThan150000 ? (
            <InputHelper text={'Sorry, you’re not eligible for our service'} error />
          ) : !(firstEvents.earnings || !!userData.earnings) ? (
            <InputHelper text={'Please select your annual income'} error />
          ) : null
        }
        options={[
          { label: Earnings.LessThan12570, value: Earnings.LessThan12570 },
          { label: Earnings.Between12571And50270, value: Earnings.Between12571And50270 },
          { label: Earnings.Between50271And150000, value: Earnings.Between50271And150000 },
          { label: Earnings.MoreThan150000, value: Earnings.MoreThan150000 },
        ]}
        onChange={value => {
          handleFormChange('earnings', value)
          setTimeout(() => clickDomBtn(`btnNext-${STEP.EARNINGS}`), 100)
        }}
      />
    </div>
  )
}
export default Income
