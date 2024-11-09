'use client'
import { SignedOut, SignInButton, SignedIn, UserButton, useClerk } from '@clerk/nextjs'
import Button from '../Button/Button'
import LinkText from '../LinkText/LinkText'
import { useClaimLogicContext } from 'qtc-new/contexts/ClaimLogicContext'
import { useSystemValues } from 'qtc-new/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'

type Props = {}

const ClerkAuth = (props: Props) => {
  const { push } = useClaimLogicContext()
  const { step } = useSystemValues()
  const showSigninButton = step === STEP.INIT
  return (
    <div className="">
      {showSigninButton && (
        <SignedOut>
          <Button size={'sm'} className="text-[13px]" onClick={() => push('/signin')}>
            Sign in
          </Button>
        </SignedOut>
      )}
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  )
}

export default ClerkAuth
