'use client'

import { ReactNode } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../shadcn/dialog'
import { X } from 'lucide-react'
import { cn } from '@qtc-repo/common/utils'
import { Button } from '../shadcn/button'

interface ModalProps {
  trigger?: ReactNode
  /**
   * Title / header of the modal
   */
  title: string
  description?: string
  /**
   * Body content of the modal
   */
  body: ReactNode

  open?: boolean

  onOpenChange?: (open: boolean) => void
  /**
   * size of the modal
   * @defaultValue default
   */
  size?: 'sm' | 'default' | 'lg' | 'xl'
  /**
   * Function to be called when the button at the bottom of modal is clicked. defaults to onClose function
   */
  onConfirm?: () => void

  /**
   * utility classes to be applied to the footer button
   */
  confirmBtnClass?: string

  /**
   * footer button label
   */
  confirmBtnLabel?: string

  noFooter?: boolean

  showIcon?: boolean
}

export function Modal({
  trigger,
  title,
  description,
  body,
  onOpenChange,
  size = 'default',
  onConfirm,
  confirmBtnClass,
  confirmBtnLabel,
  open,
  showIcon = true,
  noFooter,
}: ModalProps) {
  const sizes = {
    sm: 'max-w-[min(calc(100vw-32px),calc(28rem-40px))]',
    default: 'max-w-[min(calc(100vw-32px),calc(42rem-40px))]',
    lg: 'max-w-[min(calc(100vw-32px),calc(56rem-40px))]',
    xl: 'max-w-[min(calc(100vw-32px),calc(80rem-40px))]',
  }
  return (
    <Dialog {...(open !== undefined ? { open, onOpenChange } : {})}>
      {trigger && (
        <DialogTrigger asChild>
          <span>{trigger}</span>
        </DialogTrigger>
      )}
      <DialogContent
        className={cn(
          'z-[999] my-auto max-h-[calc(100vh-40px)] w-full gap-0 overflow-y-auto p-0',
          sizes[size],
          '[&>button]:hidden'
        )}
      >
        <DialogHeader className={cn('relative dark:border-gray-600', title && 'border-b p-5')}>
          <DialogTitle className="mr-10 text-xl text-gray-900 dark:text-white">{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
          {showIcon && (
            <DialogClose className="absolute right-5 top-5 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </DialogClose>
          )}
        </DialogHeader>
        <div className="max-w-full p-5">{body}</div>
        {!noFooter && (
          <DialogFooter className="block flex-row border-t border-gray-200 p-5 dark:border-gray-600 sm:justify-start">
            <DialogClose onClick={onConfirm} className="flex w-full justify-start">
              <Button
                className={cn(
                  'inline focus:outline-none focus:ring-4 focus:ring-gray-300 active:outline-none active:ring-4 active:ring-gray-300 dark:border-gray-500 dark:focus:ring-gray-500 dark:active:ring-gray-500',
                  confirmBtnClass
                )}
                type="button"
              >
                {confirmBtnLabel ?? 'Close'}
              </Button>
            </DialogClose>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
