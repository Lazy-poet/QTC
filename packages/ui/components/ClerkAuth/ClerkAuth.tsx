'use client'
import { SignedOut, SignedIn, UserButton } from '@clerk/nextjs'
import Button from '../Button/Button'
import { useSystemValues } from 'qtc-new/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'
import LinkText from '../LinkText/LinkText'
import { useRouter } from 'next/navigation'

const ClerkAuth = () => {
  const { step, setStep, setShowAuthPage } = useSystemValues()
  const router = useRouter()
  const goToSignIn = () => {
    setShowAuthPage(true)
    setTimeout(() => {
      router.push('/claim')
      setStep(STEP.AUTH)
    })
  }
  return (
    <div className="inline-flex items-center justify-center">
      {step !== STEP.AUTH && (
        <SignedOut>
          {step === STEP.INIT ? (
            <Button size={'sm'} className="h-7 text-[13px] sm:h-8 " onClick={goToSignIn}>
              Sign in
            </Button>
          ) : (
            <div className="font-medium">
              <LinkText text="Sign in" onClick={goToSignIn} asTrigger />
            </div>
          )}
        </SignedOut>
      )}
      {step > STEP.INIT && (
        <SignedIn>
          <UserButton />
        </SignedIn>
      )}
    </div>
  )
}

export default ClerkAuth
