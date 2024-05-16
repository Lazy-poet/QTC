import { useSystemValues } from '@/contexts/ValueContext'
import ClaimWrapper from '@/components/Claim/ClaimWrapper'
import ProgressBar from '@qtc-repo/ui/components/ProgressBar/ProgressBar'
import { Brands, STEP } from '@qtc-repo/common/constants'
import ClaimStep from '@/components/Claim/ClaimStep'
import { ACG_PERCENTS, QTC_PERCENTS } from '@qtc-repo/common/doms'
import { useEffect } from 'react'
import { toast } from 'sonner'
import Spinner from '../Spinner'
import dynamic from 'next/dynamic'

const Contact = dynamic(() => import('../steps/Contact'), {
  loading: () => <Spinner />,
})
const Address = dynamic(() => import('../steps/Address'), {
  loading: () => <Spinner />,
})
const Income = dynamic(() => import('../steps/Income'), {
  loading: () => <Spinner />,
})
const Name = dynamic(() => import('../BasicInfo/Name'), {
  loading: () => <Spinner />,
})
const DOB = dynamic(() => import('../BasicInfo').then(mod => mod.DOB), {
  loading: () => <Spinner />,
})
const Email = dynamic(() => import('../Contact').then(mod => mod.Email), {
  loading: () => <Spinner />,
})
const Phone = dynamic(() => import('../Contact').then(mod => mod.Phone), {
  loading: () => <Spinner />,
})

const Signature = dynamic(() => import('../steps/Signature'), {
  loading: () => <Spinner />,
})

const Insurance = dynamic(() => import('../steps/Insurance'), {
  loading: () => <Spinner />,
})

const Lenders = dynamic(() => import('../steps/Lenders'), {
  loading: () => <Spinner />,
})
const Refunds = dynamic(() => import('../steps/Refunds'), {
  loading: () => <Spinner />,
})
const Summary = dynamic(() => import('../steps/Summary'), {
  loading: () => <Spinner />,
})
const AllDone = dynamic(() => import('../steps/AllDone'), {
  loading: () => <Spinner />,
})

const Claim = () => {
  const { step, setStep, scrollToTop, currentStepHeight, brand } = useSystemValues()
  const PERCENTS = brand === Brands.QTC ? QTC_PERCENTS : ACG_PERCENTS

  useEffect(() => {
    // always scroll to top on step change
    scrollToTop()
    // dismiss all toasts on step change
    toast.dismiss()
    // eslint-disable-next-line
  }, [step])
  console.log('currStepheight', window.innerHeight - currentStepHeight)
  return (
    <ClaimWrapper>
      <div className="relative w-full">
        <ProgressBar
          value={+PERCENTS[step]}
          goToPrevStep={() =>
            setStep(step => {
              if (step === STEP.INSURANCE && brand === Brands.ACG) return STEP.CONTACT
              if (brand === Brands.QTC && step === STEP.NAME) return STEP.REFUNDS
              return step - 1
            })
          }
        />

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
      </div>
    </ClaimWrapper>
  )
}

export default Claim
