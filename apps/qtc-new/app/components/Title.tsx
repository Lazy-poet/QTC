import { useSystemValues } from '@/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'
import { getSubtitle, getTitle } from '@qtc-repo/common/doms'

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
        {step === STEP.STORYBOOK_SHELL ? (
          <span className={'block h-8 w-40 rounded-lg bg-gray-200 dark:bg-gray-700'} />
        ) : (
          getTitle(step, userData.firstName)
        )}
      </h1>
      <div className="mx-auto max-w-screen-xl text-left text-lg font-normal text-gray-500 dark:text-gray-400">
        {step === STEP.STORYBOOK_SHELL ? (
          <>
            <span className={'mb-2.5 block h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700'} />
            <span className={'mb-2.5 block h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700'} />
            <span className={'block h-3 w-1/2 rounded-full bg-gray-200 dark:bg-gray-700'} />
          </>
        ) : (
          getSubtitle(step, openPdf, userData)
        )}
      </div>
    </div>
  )
}

export default Title
