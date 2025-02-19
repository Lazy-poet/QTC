import './radio.css'
import { cn } from '@qtc-repo/common/utils'
import { RadioGroup, RadioGroupItem } from '../shadcn/radio-group'
import { ReactNode, forwardRef, ForwardedRef, useRef } from 'react'
import { Label } from '../shadcn/label'

export type RadioGroupProps = {
  /**
   * Radio group label
   */
  label?: string
  /**
   * Radio elements to be grouped
   */
  value: string
  /**
   * id for radio group section
   */
  id?: string
  /**
   * boolean value indicating error state for radio group
   */
  error: boolean
  /**
   * helper text for radio group
   */
  helper: ReactNode
  onChange: (value: string) => void
  options: { value: string; label: string; disabled?: boolean }[]
}
const CustomRadioGroup = forwardRef((props: RadioGroupProps, ref: ForwardedRef<HTMLDivElement>) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  return (
    <div className={`form-group sm:col-span-2`} ref={ref} id={props.id}>
      <RadioGroup data-testid="custom-radio-group" onValueChange={props.onChange} value={props.value}>
        {props.options?.map(option => (
          <Label
            key={option.value}
            htmlFor={`${props.id}-${option.value}-radio`}
            className={`radio-wrapper icon-input flex cursor-pointer items-center space-x-2 rounded-lg border border-gray-200 p-5 pr-10 dark:border-gray-700
              ${props.error ? 'error' : props.value === option.value ? 'success' : ''}
            `}
          >
            <RadioGroupItem
              value={option.value}
              id={`${props.id}-${option.value}-radio`}
              disabled={option.disabled}
              className={cn(
                '0 h-4 w-4',
                props.value === option.value && 'border-green-500 text-green-500',
                props.value !== option.value && 'radio-hover',
                props.error && 'border-red-500 text-red-500'
              )}
            />
            <span
              className={cn('h-full w-full text-lg font-normal', option.disabled && 'cursor-not-allowed opacity-50')}
            >
              {option.label}
            </span>
          </Label>
        ))}
      </RadioGroup>
      {props.helper}
    </div>
  )
})
export default CustomRadioGroup
