'use client'
import { SignedOut, SignedIn, UserButton } from '@clerk/nextjs'
import Button from '../Button/Button'
import { useSystemValues } from 'qtc-new/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'
import LinkText from '../LinkText/LinkText'
import { useRouter } from 'next/navigation'

const ClerkAuth = () => {
  const { step } = useSystemValues()
  const router = useRouter()
  return (
    <div className="inline-flex items-center justify-center">
      <SignedOut>
        {step === STEP.INIT ? (
          <Button size={'sm'} className="h-7 text-[13px] sm:h-8 " onClick={() => router.push('/sign-in')}>
            Sign in
          </Button>
        ) : (
          <div className="font-medium">
            <LinkText text="Sign in" onClick={() => router.push('/sign-in')} asTrigger />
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
