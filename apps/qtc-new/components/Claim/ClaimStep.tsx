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
}

const ClaimStep = ({ children, step }: Props) => {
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
    if (currStep > STEP.SIGNATURE && currStep !== STEP.LOGIN) {
      localStorage.clear()
    }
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
            {step === STEP.STORYBOOK_SHELL ? (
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
                    <LinkText text="Back" onClick={goToPrevStep} />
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
