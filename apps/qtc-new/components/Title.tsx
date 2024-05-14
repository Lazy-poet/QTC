import { useSystemValues } from '@/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'
import { SUB_TITLES, TITLES } from '@qtc-repo/common/doms'

type Props = {
  step: STEP
}

const Title = ({ step }: Props) => {
  const { userData, titleRef, openPdf } = useSystemValues()
  return (
    <div className="mx-auto w-full pt-4 text-center lg:pt-8">
      <h1
        {...(step === STEP.CONTACT && { ref: titleRef })}
        className="mx-auto mb-4 max-w-screen-xl text-left text-4xl font-extrabold leading-none tracking-tight text-gray-900 dark:text-white md:text-5xl"
      >
        {TITLES[step](userData.firstName)}
      </h1>
      <div className="mx-auto max-w-screen-xl text-left text-lg font-normal text-gray-500 dark:text-gray-400">
        {SUB_TITLES(step, openPdf)}
      </div>
    </div>
  )
}

export default Title
