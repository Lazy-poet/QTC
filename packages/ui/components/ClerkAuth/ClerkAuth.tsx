import { SignedOut, SignedIn, UserButton } from '@clerk/nextjs'
import Button from '../Button/Button'
import { useClaimLogicContext } from 'qtc-new/contexts/ClaimLogicContext'
import { useSystemValues } from 'qtc-new/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'
import LinkText from '../LinkText/LinkText'

const ClerkAuth = () => {
  const { push } = useClaimLogicContext()
  const { step } = useSystemValues()
  return (
    <div className="inline-flex items-center justify-center">
      <SignedOut>
        {step === STEP.INIT ? (
          <Button size={'sm'} className="h-7 text-[13px] sm:h-8 " onClick={() => push('/signin')}>
            Sign in
          </Button>
        ) : (
          <div className="font-medium">
            <LinkText text="Sign in" onClick={() => push('/signin')} />
          </div>
        )}
      </SignedOut>
      {step > STEP.INIT && (
        <SignedIn>
          <UserButton />
        </SignedIn>
      )}
    </div>
  )
}

export default ClerkAuth
