'use client'
import { useSystemValues } from '@/contexts/ValueContext'
import { ToastError } from '@qtc-repo/common/constants'
import { useInterval } from '@qtc-repo/common/hooks/useInterval'
import { toast } from '@qtc-repo/common/utils'
import { NextButton } from '@qtc-repo/ui/components/Button'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import React, { useCallback, useEffect, useState } from 'react'

const EMAIL_RESEND_COUNTDOWN = 60
const EmailVerificaiton = () => {
  const { userData, sendConfirmationEmail } = useSystemValues()
  const [loading, setLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)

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
    toast(ToastError.CUSTOM, 'Email sent', 'email-sent-toast', 'success', { duration: 3000 })
    if (countdown === 0) {
      startCountdown()
    }
    setLoading(false)
  }

  return (
    <div className="flex w-full flex-col gap-10 sm:grid-cols-2">
      <div className="mx-auto max-w-screen-xl text-left text-lg font-normal text-gray-500 dark:text-gray-400">
        <span>
          A verification email been sent to{' '}
          <span className="break-all font-semibold text-gray-900 dark:text-white">{userData?.email}</span>. Please click
          on the link to continue.
          <br />
          <br />
          Not received the email? Please check your spam folder or{' '}
          <LinkText text="send the email again" onClick={handleClick} disabled={countdown > 0} />
        </span>
      </div>
      <NextButton
        loading={loading}
        loadingText="Please wait..."
        label={`Resend verification mail ${countdown > 0 ? `in 0:${countdown.toString().padStart(2, '0')}s` : ''}`}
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
