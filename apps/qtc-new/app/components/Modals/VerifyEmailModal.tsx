'use client'
import { Modal } from '@qtc-repo/ui/components/Modal/Modal'
import { Button } from '@qtc-repo/ui/components/Button'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'

interface VerifyEmailModalProps {
  isOpen: boolean
  email: string
  onResend: VoidFunction
  onUseAnotherMethod: VoidFunction
  onOpenChange?: VoidFunction
  resendCountdown?: number
}

export const VerifyEmailModal = ({
  isOpen,
  email,
  onResend,
  onUseAnotherMethod,
  onOpenChange,
  resendCountdown,
}: VerifyEmailModalProps) => {
  return (
    <Modal
      open={isOpen}
      title=""
      size="sm"
      noFooter
      showIcon={false}
      onOpenChange={onOpenChange}
      body={
        <div className="flex flex-col items-center py-5">
          <div className="mb-5 text-center">
            <h2 className="mb-2.5 text-xl font-semibold">Check your email</h2>
            <div className="text-base">
              <p className="text-muted-foreground">Use the verification link sent to your email</p>
              <div className="mb-4 inline-flex items-center gap-1.5 text-foreground">
                <span className="">{email}</span>
                <Button
                  tabIndex={-1}
                  variant="ghost"
                  size="icon"
                  className="size-fit rounded-sm text-blue-600"
                  onClick={onUseAnotherMethod}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 16" className="h-4 w-4 shrink-0">
                    <path
                      d="M13.598 5.108c-.418.419-.628.628-.847.669-.22.04-.364-.104-.652-.392l-.984-.984c-.288-.288-.432-.432-.392-.652.04-.22.25-.428.669-.847l.226-.227c.419-.418.628-.628.848-.668.22-.04.364.103.652.392l.983.983c.289.288.433.432.392.652-.04.22-.25.429-.668.848l-.227.226ZM4.66 13.688l-1.206.223c-.5.092-.75.138-.876.011-.127-.126-.08-.376.011-.876l.223-1.206c.04-.217.06-.325.118-.43.058-.105.15-.196.33-.377l5.554-5.554c.419-.418.628-.628.848-.668.22-.04.364.103.652.392l.983.983c.289.288.433.432.392.652-.04.22-.25.429-.668.848l-5.554 5.553c-.181.182-.272.273-.377.331-.105.058-.213.078-.43.118ZM9.25 12.5a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5h-4.5Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 text-sm font-medium text-foreground">
            <LinkText
              asTrigger
              disabled={!!resendCountdown}
              hover
              text={`Didn't receive a link? Resend ${resendCountdown ? `(${resendCountdown})` : ''}`}
              onClick={onResend}
            />
            <LinkText asTrigger hover text="Use another method" onClick={onUseAnotherMethod} />
          </div>
        </div>
      }
    />
  )
}
