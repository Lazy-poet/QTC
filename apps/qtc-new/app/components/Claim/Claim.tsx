import { useSystemValues } from '@/contexts/ValueContext'
import ClaimWrapper from './ClaimWrapper'
import ProgressBar from '@qtc-repo/ui/components/ProgressBar/ProgressBar'
import { STEP } from '@qtc-repo/common/constants'
import ClaimStep from './ClaimStep'
import { getStepProgress } from '@qtc-repo/common/doms'
import { useEffect } from 'react'
import { toast } from 'sonner'
import dynamic from 'next/dynamic'
import ClaimSkeleton, { ClaimFormSkeleton } from './Claim.skeleton'
import { scrollToTop } from '@qtc-repo/common/utils'
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import TempDetails from '../TempDetails'
import { useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import { SignInForm } from 'app/sign-in/SignInForm'

const Contact = dynamic(() => import('../steps/Contact'), {
  loading: () => <ClaimFormSkeleton />,
})
const Address = dynamic(() => import('../steps/Address'), {
  loading: () => <ClaimFormSkeleton />,
})
const Income = dynamic(() => import('../steps/Income'), {
  loading: () => <ClaimFormSkeleton />,
})
const Employment = dynamic(() => import('../steps/Employment'), {
  loading: () => <ClaimFormSkeleton />,
})
const DOB = dynamic(() => import('../BasicInfo').then(mod => mod.DOB), {
  loading: () => <ClaimFormSkeleton />,
})

const Signature = dynamic(() => import('../steps/Signature'), {
  loading: () => <ClaimFormSkeleton />,
})

const Insurance = dynamic(() => import('../steps/Insurance'), {
  loading: () => <ClaimFormSkeleton />,
})

const Refunds = dynamic(() => import('../steps/Refunds'), {
  loading: () => <ClaimFormSkeleton />,
})
const Summary = dynamic(() => import('../steps/Summary'), {
  loading: () => <ClaimFormSkeleton />,
})
const AllDone = dynamic(() => import('../steps/AllDone'), {
  loading: () => <ClaimFormSkeleton />,
})

const Claim = () => {
  const { step, currentStepHeight, showBackdrop } = useSystemValues()
  const { goToNextStep, init, goToPrevStep } = useClaimLogicContext()
  const { theme } = useThemeContext()
  useEffect(() => {
    // always scroll to top on step change
    scrollToTop()
    // dismiss all toasts on step change
    toast.dismiss()
  }, [step])
  return (
    <ClaimWrapper>
      <div data-testid="claim_steps_container" className="relative w-full">
        <ProgressBar value={getStepProgress(step)} theme={theme} hide={false} goBack={goToPrevStep} />
        <form
          style={{
            height: currentStepHeight,
          }}
          className={`relative ${init ? 'hidden' : 'flex'} w-full overflow-hidden`}
          data-testid="claim_steps"
          onSubmit={e => {
            e.preventDefault()
            goToNextStep()
          }}
        >
          {showBackdrop ? (
            <ClaimSkeleton />
          ) : (
            <>
              <TempDetails />
              <ClaimStep step={STEP.EMPLOYMENT_STATUS}>
                <Employment />
              </ClaimStep>
              <ClaimStep step={STEP.EARNINGS}>
                <Income />
              </ClaimStep>
              <ClaimStep step={STEP.CONTACT}>
                <Contact />
              </ClaimStep>
              <ClaimStep step={STEP.DOB}>
                <DOB />
              </ClaimStep>
              <ClaimStep step={STEP.AUTH} showTitle={false}>
                <div className="-mt-10">
                  <SignInForm />
                </div>
              </ClaimStep>
              <ClaimStep step={STEP.REFUNDS}>
                <Refunds />
              </ClaimStep>
              <ClaimStep step={STEP.ADDRESS}>
                <Address />
              </ClaimStep>
              <ClaimStep step={STEP.SIGNATURE}>
                <Signature />
              </ClaimStep>
              <ClaimStep step={STEP.SUMMARY}>
                <Summary />
              </ClaimStep>
              <ClaimStep step={STEP.INSURANCE}>
                <Insurance />
              </ClaimStep>
              <ClaimStep step={STEP.ALL_DONE}>
                <AllDone />
              </ClaimStep>
            </>
          )}
        </form>
      </div>
    </ClaimWrapper>
  )
}

export default Claim
