import Logo from 'qtc-new/app/components/Logo'
import { THEME } from '@qtc-repo/common/contexts/ThemeContext'
import dynamic from 'next/dynamic'

const ClerkAuth = dynamic(() => import('../ClerkAuth/ClerkAuth'))

export type Props = {
  /**
   * Integer value indicating progress of the bar (in percent)
   */
  value: number
  /**
   * Boolean value indicating whether to hide the bar or not
   */
  hide?: boolean
  theme: THEME
}

const ProgressBar = ({ hide, value, theme }: Props) => {
  const clampValue = () => {
    return Math.min(100, Math.max(0, value))
  }
  return (
    <div className="mx-auto mt-5 w-full text-center lg:mt-10" data-testid="progress-bar">
      {!hide && (
        <>
          <div className="mb-1 flex items-center justify-between">
            <div className="">
              <Logo dark={theme === THEME.LIGHT} imgClass="w-[200px] sm:w-[200px]" />
            </div>
            {process.env.NODE_ENV !== 'test' && <ClerkAuth />}
          </div>
          <div className="my-4 h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 md:my-5" role="progressbar">
            <div
              className="h-2.5 rounded-full bg-green-500 transition-all duration-500"
              style={{ width: `${clampValue()}%` }}
              id={'progressbar'}
            ></div>
          </div>
        </>
      )}
    </div>
  )
}

export default ProgressBar
