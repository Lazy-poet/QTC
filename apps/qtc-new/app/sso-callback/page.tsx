import { AuthenticateWithRedirectCallback } from '@clerk/nextjs'
import BackdropSpinner from 'app/components/BackdropSpinner'

export default function SSOCallback() {
  return (
    <>
      <BackdropSpinner helper="Authenticating, please wait..." />
      <AuthenticateWithRedirectCallback />
    </>
  )
}
