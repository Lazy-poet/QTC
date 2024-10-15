'use client'
import { useSystemValues } from '@/contexts/ValueContext'
import { ToastError } from '@qtc-repo/common/constants'
import { useInterval } from '@qtc-repo/common/hooks/useInterval'
import { toast } from '@qtc-repo/common/utils'
import { NextButton } from '@qtc-repo/ui/components/Button'
import React, { useCallback, useEffect, useState } from 'react'

type Props = {}

const EMAIL_RESEND_COUNTDOWN = 60
const EmailVerificaiton = () => {
  const { userData, emailVerificationSent, setEmailVerificationSent, setLinkCode } = useSystemValues()
  const [loading, setLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const email = userData.email
  const sendConfirmationEmail = useCallback(async () => {
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name: userData.firstName }),
      })

      if (!response.ok) {
        return false
      }
      const { data } = await response.json()
      if (data?.link_code) {
        setLinkCode(data.link_code)
      }
      return true
    } catch (error) {
      console.error('Error:', error)
    }
  }, [email])

  useEffect(() => {
    if (emailVerificationSent) setEmailVerificationSent(false)
  }, [userData.email])

  const startCountdown = useCallback(() => {
    setCountdown(EMAIL_RESEND_COUNTDOWN)
  }, [])

  useInterval(
    () => {
      setCountdown(prevcountdown => Math.max(0, prevcountdown - 1))
    },
    countdown > 0 ? 1000 : null
  )

  const handleClick = async () => {
    setLoading(true)
    await sendConfirmationEmail()
    setEmailVerificationSent(true)
    toast(ToastError.CUSTOM, 'Email sent', 'email-sent-toast', 'success', { duration: 3000 })
    if (countdown === 0) {
      startCountdown()
    }
    setLoading(false)
  }

  return (
    <div className="flex w-full flex-col gap-10 sm:grid-cols-2">
      <div className="mx-auto max-w-screen-xl text-left text-lg font-normal text-gray-500 dark:text-gray-400">
        {emailVerificationSent ? (
          <span>
            We have sent a verification link to you at{' '}
            <span className="break-all font-semibold text-gray-900 dark:text-white">{userData?.email}</span>. Please
            check your inbox and click the link to confirm your email address or click the button below to resend if you
            have not received it.
          </span>
        ) : (
          <span>
            To continue with your claim process, we need to verify your email address.{' '}
            <span className="mt-5 block">
              Click the button below to receive a verification mail to the provided email address{' '}
              <span className="font-semibold text-gray-900 dark:text-white">{userData?.email}</span> or go back to edit
              if incorrect.
            </span>
          </span>
        )}
      </div>
      <NextButton
        loading={loading}
        loadingText="Please wait..."
        label={
          emailVerificationSent
            ? `Resend verification mail ${countdown > 0 ? `in 0:${countdown.toString().padStart(2, '0')}s` : ''}`
            : 'Send verification mail'
        }
        secure={false}
        id={`btnNext-emailVerificaiton`}
        showArrow={false}
        disabled={countdown > 0}
        onClick={handleClick}
      />
    </div>
  )
}

export default EmailVerificaiton
