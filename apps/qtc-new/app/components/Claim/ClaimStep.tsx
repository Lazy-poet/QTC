'use client'
import { useEffect, useRef, useState } from 'react'
import Title from '../Title'
import { useSystemValues } from '@/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'
import { getNextButtonLabels, getNextButtonTimers, NEXT_BUTTON_HELPERS } from '@qtc-repo/common/doms'
import NextButton from '@qtc-repo/ui/components/Button/NextButton'
import { useRealtimeContext } from '@/contexts/RealtimeContext'
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
type Props = {
  children: React.ReactNode
  step: STEP
  shell?: boolean
}

const ClaimStep = ({ children, step, shell }: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const {
    openPdf,
    step: currStep,
    userData,
    setCurrentStepHeight,
    emailValidation,
    setStepLoading,
    setEditingSummary,
    setEmailValidation,
    stepLoading,
    nextButtonRef,
  } = useSystemValues()
  const { clickButton } = useRealtimeContext()
  const [recalibrate, setRecalibrate] = useState(false)
  const { goToNextStep, goToPrevStep } = useClaimLogicContext()
  // recalculate dynamic height when height of element changes
  useEffect(() => {
    setStepLoading(false)
    if (step === currStep) {
      const resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
          if (entry.target === ref.current) {
            setRecalibrate(true)
          }
        }
      })
      let currentRef = ref.current
      if (currentRef) {
        resizeObserver.observe(currentRef)
      }

      // Clean up the observer when the component unmounts
      return () => {
        if (currentRef) {
          resizeObserver.unobserve(currentRef)
        }
      }
    }

    if (currStep === STEP.SUMMARY) {
      setEditingSummary(false)
    }
    // eslint-disable-next-line
  }, [currStep])

  useEffect(() => {
    if (!ref.current) {
      return
    }
    if (step === currStep) {
      if (recalibrate) {
        setTimeout(() => {
          const el = ref.current?.getBoundingClientRect()
          if (el?.height) setCurrentStepHeight(el.height)
          setRecalibrate(false)
        }, 500) // timeout has to be same duration as slide animation
      }
    }
    //eslint-disable-next-line
  }, [currStep, recalibrate, ref.current])

  //SIMULATE CLICKING THE NEXT BUTTON WHEN MAIL VALIDATION IS DONE
  useEffect(() => {
    if (currStep !== STEP.CONTACT || !emailValidation.proceed) return
    if (!emailValidation.loading && emailValidation.proceed) {
      setTimeout(() => {
        goToNextStep()
      }, 0)
      setStepLoading(false)
      setEmailValidation(v => ({ ...v, proceed: false }))
    }
  }, [emailValidation.loading, emailValidation.proceed])

  /**
   * This state value hides all the children of inactive steps by setting their visibility to hidden so they don't mess up tabbing flow
   */
  const [hideChildren, setHideChildren] = useState(false)

  useEffect(() => {
    setTimeout(() => setHideChildren(currStep !== step), 200)
  }, [currStep])
  return (
    <div
      ref={ref}
      data-testid={`claim_step_${step}`}
      className={`[&_*]:linear absolute w-full px-1 transition-[visibility,left]  ease-in  [&_*]:transition-[visibility] delay-${Math.abs(
        50 * (currStep - step) || 50
      )} duration-500 ${
        step === currStep
          ? 'opacity-1 visible left-0'
          : step < currStep
            ? `invisible -left-[150%]`
            : `invisible left-[100vw]`
      } ${hideChildren ? '[&_*]:invisible' : ''}`}
    >
      <Title step={step} />
      <div className={'mb-20 mt-10'}>
        {children}
        {![STEP.ALL_DONE].includes(step) && (
          <div className={'mt-10'}>
            {shell ? (
              <div className={'h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700 md:h-20'} />
            ) : (
              <>
                <div className="h-1 w-full text-lg" />
                <div className=" flex flex-col gap-5">
                  <NextButton
                    timer={getNextButtonTimers(step)}
                    buttonRef={nextButtonRef}
                    loading={stepLoading}
                    label={getNextButtonLabels(step)}
                    helper={NEXT_BUTTON_HELPERS(step, openPdf)}
                    id={`btnNext-${step}`}
                    showArrow
                    onClick={e => {
                      if (e.isTrusted) {
                        clickButton(`btnNext-${step}`)
                      }
                    }}
                  />
                  <div className="block text-center text-lg font-medium">
                    <button
                      className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 underline dark:text-blue-500"
                      onClick={e => {
                        e.preventDefault()
                        e.stopPropagation()
                        goToPrevStep()
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M7.70703 14.707C7.5195 14.8945 7.26519 14.9998 7.00003 14.9998C6.73487 14.9998 6.48056 14.8945 6.29303 14.707L2.29303 10.707C2.10556 10.5195 2.00024 10.2651 2.00024 9.99998C2.00024 9.73482 2.10556 9.48051 2.29303 9.29298L6.29303 5.29298C6.48163 5.11082 6.73423 5.01003 6.99643 5.01231C7.25863 5.01458 7.50944 5.11975 7.69485 5.30516C7.88026 5.49057 7.98543 5.74138 7.9877 6.00358C7.98998 6.26578 7.88919 6.51838 7.70703 6.70698L5.41403 8.99998H17C17.2652 8.99998 17.5196 9.10534 17.7071 9.29287C17.8947 9.48041 18 9.73476 18 9.99998C18 10.2652 17.8947 10.5196 17.7071 10.7071C17.5196 10.8946 17.2652 11 17 11H5.41403L7.70703 13.293C7.8945 13.4805 7.99982 13.7348 7.99982 14C7.99982 14.2651 7.8945 14.5195 7.70703 14.707Z"
                        />
                      </svg>
                      <LinkText text="Back" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ClaimStep
