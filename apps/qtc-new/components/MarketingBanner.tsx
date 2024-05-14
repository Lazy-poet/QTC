import { STEP } from '@qtc-repo/common/constants'
import Trustpilot from './Trustpilot'
import { useSystemValues } from '@/contexts/ValueContext'
const MarketingBanner = () => {
  const { step } = useSystemValues()
  return (
    <>
      {step === STEP.EARNINGS && (
        <div
          id="marketing-banner"
          tabIndex={-1}
          className="relative z-10 mx-4 mt-5 flex hidden w-[calc(100%-2rem)] flex-col justify-between rounded-lg border border-gray-100  bg-white p-5 shadow-sm dark:border-gray-600 dark:bg-gray-700 md:flex-row lg:max-w-7xl"
        >
          <div className="flex flex-col items-start text-gray-900 dark:text-white md:flex-row md:items-center">
            <>
              <div className="flex w-full flex-col items-center justify-center gap-1 text-center">
                <div className="text-left text-xs">
                  <Trustpilot />
                </div>
              </div>
            </>
          </div>
        </div>
      )}
    </>
  )
}

export default MarketingBanner
