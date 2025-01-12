import { useSystemValues } from '@/contexts/ValueContext'
import Spinner from './Spinner'
import { STEP } from '@qtc-repo/common/constants'
import Logo from './Logo'
import { useEffect } from 'react'
import { disableScroll, enableScroll } from '@qtc-repo/common/utils'
import { THEME, useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'

const Loading = () => {
  const {
    userData: { firstName },
    step,
    submittingClaims,
    showBackdrop,
  } = useSystemValues()
  useEffect(() => {
    if (showBackdrop) return
    disableScroll()

    return enableScroll
  }, [])

  const { theme } = useThemeContext()
  return (
    <div className="fixed left-0 top-0 z-50 flex h-screen w-screen flex-col items-center justify-center gap-2 bg-[#f7f7f7] p-5 dark:bg-gray-700">
      {(step === STEP.REFUNDS || step === STEP.SIGNATURE) && (
        <div className=" text-sm">
          <Logo dark={theme === THEME.LIGHT} preventDefault />
        </div>
      )}
      <Spinner
        className="my-2"
        large
        {...(step === STEP.REFUNDS && {
          timer: 3000,
          helper: `Checking your Information, <span style="font-weight: bold">${firstName}</span>`,
        })}
        {...(submittingClaims && {
          timer: 5000,
        })}
      />
    </div>
  )
}

export default Loading
