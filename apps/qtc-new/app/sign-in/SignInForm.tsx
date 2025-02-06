'use client'
import { useSignIn, useSignUp } from '@clerk/nextjs'
import { useState, useRef, useEffect } from 'react'
import { VerifyEmailModal } from '../components/Modals/VerifyEmailModal'
import { Button, NextButton } from '@qtc-repo/ui/components/Button'
import TextInput from '@qtc-repo/ui/components/TextInput/TextInput'
import Divider from '@qtc-repo/ui/components/Divider/Divider'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { cn, validateEmail } from '@qtc-repo/common/utils'
import { OAuthStrategy } from '@clerk/types'

export const SignInForm = () => {
  const { isLoaded: isSignInLoaded, signIn } = useSignIn()
  const { isLoaded: isSignUpLoaded, signUp, setActive } = useSignUp()
  const [emailAddress, setEmailAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [showVerifyModal, setShowVerifyModal] = useState(false)
  const [resendCountdown, setResendCountdown] = useState<number>(0)
  const [loadingProvider, setLoadingProvider] = useState<'oauth_google' | 'oauth_microsoft' | null>(null)
  const authMethod = isSignUp ? signUp : signIn
  const countdownRef = useRef<number>()

  const clearCountDown = () => {
    countdownRef.current && window.clearInterval(countdownRef.current)
  }
  const startResendCountdown = () => {
    clearCountDown()
    setResendCountdown(60)
    countdownRef.current = window.setInterval(() => {
      setResendCountdown(prev => {
        if (prev <= 1) {
          clearCountDown()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }
  useEffect(() => {
    return clearCountDown
  }, [])
  const authWith = (strategy: OAuthStrategy, method?: typeof signIn | typeof signUp) => {
    return (method || authMethod)!.authenticateWithRedirect({
      strategy,
      redirectUrl: '/sign-up/sso-callback',
      redirectUrlComplete: '/claim',
    })
  }

  const handleOAuthSignIn = async (provider: 'oauth_google' | 'oauth_microsoft') => {
    // Make sure both sign‑in and sign‑up flows are loaded before proceeding.
    if (!isSignInLoaded || !isSignUpLoaded) return
    try {
      setLoadingProvider(provider)
      setError('')

      // Attempt OAuth authentication.
      await authWith(provider)
      // console.log('OAuth response:', { signIn, signUp })

      // Extract verification statuses and any errors.
      const { status: signUpStatus, error: signUpError } = signUp.verifications.externalAccount
      const { status: signInStatus, error: signInError } = signIn.firstFactorVerification
      // console.log(`Sign-up status: ${signUpStatus}, Sign-in status: ${signInStatus}`)
      // console.log('Verification errors:', signUpError, signInError)

      // Case 1: User is trying to sign up with a provider that’s already linked.
      if (signUpStatus === 'transferable' && signUpError?.code === 'external_account_exists') {
        // console.log('Detected existing OAuth account during sign-up; initiating account transfer...')
        await authWith(provider, signIn)
        return
      }

      // Case 2: The sign-in verification indicates the flow should transfer (e.g. new user trying to sign in instead of sign up).
      if (signInStatus === 'transferable') {
        // console.log('Detected transferable sign-in state; handling as a sign-in conflict...')
        await authWith(provider, signUp)
        return
      }

      // Case 3: Neither condition applies—this is a normal successful auth.
      // console.log('No transfer necessary. Proceeding with normal authentication flow.')
      // Proceed with any additional steps (e.g. redirecting the user, saving tokens, etc.)
    } catch (err: any) {
      // Set a user-friendly error message (adjust as necessary).
      setError(err.errors?.[0]?.message || err.message || 'Authentication failed')
      console.error('OAuth error:', err)
    } finally {
      setLoadingProvider(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isSignInLoaded || !isSignUpLoaded) return
    try {
      const emailValid = validateEmail(emailAddress)
      if (!emailValid) {
        setError('Please enter a valid email address')
        return
      }
      setLoading(true)
      setError('')

      if (isSignUp) {
        await signUp.create({
          emailAddress,
        })
        await signUp.prepareEmailAddressVerification({
          strategy: 'email_link',
          redirectUrl: `${window.location.origin}/claim`,
        })
      } else {
        await signIn.create({
          identifier: emailAddress,
          strategy: 'email_link',
          redirectUrl: `${window.location.origin}/claim`,
        })
      }

      setShowVerifyModal(true)
      startResendCountdown()
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (!isSignInLoaded || !isSignUpLoaded || resendCountdown > 0) return

    try {
      setLoading(true)
      if (isSignUp) {
        await signUp.prepareEmailAddressVerification({
          strategy: 'email_link',
          redirectUrl: `${window.location.origin}/claim`,
        })
      } else {
        await signIn.create({
          identifier: emailAddress,
          strategy: 'email_link',
          redirectUrl: `${window.location.origin}/claim`,
        })
      }
      startResendCountdown()
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="mx-auto mb-10 w-full pt-4 text-center lg:pt-8">
        <h1 className="mx-auto mb-4 max-w-screen-xl text-left text-4xl font-extrabold leading-none tracking-tight text-gray-900 dark:text-white md:text-5xl">
          {isSignUp ? 'Create your account' : 'Sign in to your account'}
        </h1>
        <div className="mx-auto max-w-screen-xl text-left text-lg font-normal text-gray-500 dark:text-gray-400">
          {isSignUp
            ? 'To continue with your claim, please create an account'
            : 'To continue with your claim, please sign in to your account'}
        </div>
      </div>

      <div className="w-full max-w-2xl">
        <div className="space-y-6">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => handleOAuthSignIn('oauth_google')}
                variant="outline"
                disabled={!!loadingProvider}
                className="relative h-[42px] w-full hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <div className={cn('flex items-center justify-center')}>
                  <img
                    src="https://img.clerk.com/static/google.svg"
                    alt="Google"
                    className={`h-5 w-5 ${loadingProvider === 'oauth_google' ? 'opacity-50' : ''}`}
                  />
                </div>
                <span className="text-sm">{loadingProvider === 'oauth_google' ? 'Connecting...' : 'Google'}</span>
              </Button>

              <Button
                onClick={() => handleOAuthSignIn('oauth_microsoft')}
                variant="outline"
                disabled={!!loadingProvider}
                className="relative h-[42px] w-full gap-2 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <div className={cn('flex items-center justify-center')}>
                  <img
                    src="https://img.clerk.com/static/microsoft.svg"
                    alt="Microsoft"
                    className={`h-5 w-5 ${loadingProvider === 'oauth_microsoft' ? 'opacity-50' : ''}`}
                  />
                </div>
                <span className="text-sm">{loadingProvider === 'oauth_microsoft' ? 'Connecting...' : 'Microsoft'}</span>
              </Button>
            </div>

            <Divider>or</Divider>

            <div className="space-y-[40px]">
              <div>
                <TextInput
                  id="signin-email"
                  name="signin-email"
                  type="email"
                  value={emailAddress}
                  onChange={e => setEmailAddress(e.target.value)}
                  onBlur={e => {
                    const errorText = 'Please enter a valid email address'
                    if (!validateEmail(e.target.value)) {
                      setError(errorText)
                    } else {
                      setError(text => text.replace(errorText, ''))
                    }
                  }}
                  placeholder="Enter your email address"
                  label=""
                  error={!!error}
                  helper={error && <InputHelper error text={error} />}
                />
              </div>
              <div className="space-y-2">
                <NextButton
                  onClick={handleSubmit}
                  disabled={loading || !!loadingProvider}
                  label={loading ? 'Please wait...' : 'Continue'}
                  btnClass="p-4"
                />
                <div>
                  <p className="text-sm  text-muted-foreground">
                    {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                    <span className="font-medium text-foreground">
                      <LinkText
                        onClick={() => {
                          setIsSignUp(!isSignUp)
                          setError('')
                          setEmailAddress('')
                        }}
                        asTrigger
                        hover
                        disabled={!!loadingProvider}
                        text={isSignUp ? 'Sign in' : 'Sign up'}
                      />
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VerifyEmailModal
        isOpen={showVerifyModal}
        email={emailAddress}
        onResend={handleResend}
        onUseAnotherMethod={() => setShowVerifyModal(false)}
        resendCountdown={resendCountdown}
      />
    </>
  )
}
