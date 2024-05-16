import React from 'react'
import { useSystemValues } from '@/contexts/ValueContext'
import LinearBuffer from '@qtc-repo/ui/components/Loaders/LinearBuffer'
import DefaultSpinner from '@qtc-repo/ui/components/Loaders/DefaultSpinner'

const Spinner = ({
  className,
  helper,
  timer,
}: {
  className?: string
  helper?: string
  large?: boolean
  timer?: number
}) => {
  const { submittingClaims } = useSystemValues()
  return (
    <div role="status" className={`flex flex-col items-center justify-center gap-4 ${className} dark:text-white`}>
      {helper && (
        <p
          dangerouslySetInnerHTML={{ __html: helper }}
          className="mx-auto block text-center text-[22px] text-[#0E1428] dark:text-white"
        />
      )}
      <span className="sr-only">Loading...</span>
      {submittingClaims ? (
        <div className="">
          <div className="w-full min-w-[400px]">
            <LinearBuffer timer={timer!} />
          </div>
          <p className="mx-auto mt-[30px] block text-center text-[25px] font-bold text-[#0E1428] dark:text-white ">
            Submitting your claim
          </p>
          <p className="mx-auto mt-[15px] block text-center text-base font-light text-[#0E1428] dark:text-white">
            Please be patient...
          </p>
        </div>
      ) : (
        <DefaultSpinner />
      )}
      {}
    </div>
  )
}

export default Spinner
