import { useSystemValues } from '@/contexts/ValueContext'
import React, { useEffect, useRef, useState } from 'react'
import Utils from '@qtc-repo/common/utils'

type Props = {}

const Banner = (props: Props) => {
  const [height, setHeight] = useState(50)
  const { showBanner, setShowBanner } = useSystemValues()
  const banner = useRef<HTMLDivElement>(null)
  useEffect(() => {
    Utils.scrollToTop()
  }, [])

  useEffect(() => {
    const listener = () => {
      if (banner.current) {
        setHeight(banner.current!.offsetHeight)
      }
    }
    listener()
    window.addEventListener('resize', listener)
    return () => {
      window.removeEventListener('resize', listener)
    }
  }, [banner])

  return (
    <div className="h-12 w-full bg-gray-50 transition-all dark:bg-gray-800" style={{ height }}>
      <div
        id="banner"
        ref={banner}
        tabIndex={-1}
        className={
          !showBanner ? 'hidden' : 'fixed z-50 flex w-full justify-between bg-red-50 px-2 py-3 text-red-800 sm:px-4'
        }
      >
        <div className="mx-auto flex items-center gap-2">
          <svg
            aria-hidden="true"
            className="mr-3 inline h-5 w-5 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            ></path>
          </svg>

          <p className="text-sm font-medium md:my-0">You Must Claim Now To Beat The 5 April Deadline</p>
        </div>
        <button
          aria-label="close"
          onClick={() => {
            setShowBanner(false)
            setHeight(0)
          }}
          data-collapse-toggle="banner"
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-1.5 text-sm text-red-500 hover:bg-red-200"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Banner
