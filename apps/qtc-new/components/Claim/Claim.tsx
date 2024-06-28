import { useSystemValues } from '@/contexts/ValueContext'
import ClaimWrapper from '@/components/Claim/ClaimWrapper'
import ProgressBar from '@qtc-repo/ui/components/ProgressBar/ProgressBar'
import { Brands, STEP } from '@qtc-repo/common/constants'
import ClaimStep from '@/components/Claim/ClaimStep'
import { ACG_PERCENTS, QTC_PERCENTS } from '@qtc-repo/common/doms'
import { useEffect } from 'react'
import { toast } from 'sonner'
import dynamic from 'next/dynamic'
import ClaimSkeleton, { ClaimFormSkeleton } from './Claim.skeleton'
import { scrollToTop } from '@qtc-repo/common/utils'

const Contact = dynamic(() => import('../steps/Contact'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const Address = dynamic(() => import('../steps/Address'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const Income = dynamic(() => import('../steps/Income'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const Name = dynamic(() => import('../BasicInfo/Name'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const DOB = dynamic(() => import('../BasicInfo').then(mod => mod.DOB), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const Email = dynamic(() => import('../Contact').then(mod => mod.Email), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const Phone = dynamic(() => import('../Contact').then(mod => mod.Phone), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})

const Signature = dynamic(() => import('../steps/Signature'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})

const Insurance = dynamic(() => import('../steps/Insurance'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})

const Lenders = dynamic(() => import('../steps/Lenders'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const Refunds = dynamic(() => import('../steps/Refunds'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const Summary = dynamic(() => import('../steps/Summary'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})
const AllDone = dynamic(() => import('../steps/AllDone'), {
  loading: () => <ClaimFormSkeleton />,
  ssr: false,
})

const Claim = () => {
  const { step, setStep, currentStepHeight, brand, showBackdrop, editingSummary, setEditingSummary } = useSystemValues()
  const PERCENTS = brand === Brands.QTC ? QTC_PERCENTS : ACG_PERCENTS

  useEffect(() => {
    // always scroll to top on step change
    scrollToTop()
    // dismiss all toasts on step change
    toast.dismiss()
  }, [step])
  return (
    <ClaimWrapper>
      <div className="relative w-full">
        <ProgressBar
          value={+PERCENTS[step]}
          goToPrevStep={() =>
            setStep(step => {
              if (editingSummary) setEditingSummary(false)
              if (step === STEP.INSURANCE && brand === Brands.ACG) return STEP.CONTACT
              if (brand === Brands.QTC && step === STEP.NAME) return STEP.REFUNDS
              return step - 1
            })
          }
          hide={step > STEP.SIGNATURE}
        />
        {showBackdrop ? (
          <ClaimSkeleton />
        ) : (
          <div
            style={{
              height: currentStepHeight,
            }}
            className="relative flex w-full overflow-hidden"
          >
            {brand === Brands.ACG ? (
              <ClaimStep step={STEP.CONTACT}>
                <Contact />
              </ClaimStep>
            ) : (
              <>
                <ClaimStep step={STEP.NAME}>
                  <Name />
                </ClaimStep>
                <ClaimStep step={STEP.DOB}>
                  <DOB />
                </ClaimStep>
                <ClaimStep step={STEP.EMAIL}>
                  <Email />
                </ClaimStep>
                <ClaimStep step={STEP.PHONE}>
                  <Phone />
                </ClaimStep>
              </>
            )}
            {brand === Brands.QTC && (
              <ClaimStep step={STEP.ADDRESS}>
                <Address />
              </ClaimStep>
            )}
            <ClaimStep step={STEP.EARNINGS}>
              <Income />
            </ClaimStep>
            <ClaimStep step={STEP.SIGNATURE}>
              <Signature />
            </ClaimStep>
            <ClaimStep step={STEP.INSURANCE}>
              <Insurance />
            </ClaimStep>
            <ClaimStep step={STEP.REFUNDS}>
              <Refunds />
            </ClaimStep>
            <ClaimStep step={STEP.LENDERS}>
              <Lenders />
            </ClaimStep>
            <ClaimStep step={STEP.SUMMARY}>
              <Summary />
            </ClaimStep>

            <ClaimStep step={STEP.ALL_DONE}>
              <AllDone />
            </ClaimStep>
          </div>
        )}
      </div>
    </ClaimWrapper>
  )
}

export default Claim
