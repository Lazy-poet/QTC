'use client'
import { SignedOut, SignedIn, UserButton } from '@clerk/nextjs'
import Button from '../Button/Button'
import { useClaimLogicContext } from 'qtc-new/contexts/ClaimLogicContext'
import { useSystemValues } from 'qtc-new/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'

const ClerkAuth = () => {
  const { push } = useClaimLogicContext()
  const { step } = useSystemValues()
  const showSigninButton = step === STEP.INIT
  return (
    <div className="inline-flex items-center justify-center">
      {showSigninButton && (
        <SignedOut>
          <Button size={'sm'} className="h-7 text-[13px] sm:h-8 " onClick={() => push('/signin')}>
            Sign in
          </Button>
        </SignedOut>
      )}
      {!showSigninButton && (
        <SignedIn>
          <UserButton />
        </SignedIn>
      )}
    </div>
  )
}

export default ClerkAuth
