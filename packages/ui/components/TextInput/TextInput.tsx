import {SectionIds} from '@qtc-repo/common/constants'
import {ChangeEvent, ForwardedRef, forwardRef} from 'react'

export type InputProps = Omit<React.HTMLProps<HTMLInputElement>, 'className' | 'onChange'> & {
  /**
   * The Input label
   */
  label: string
  /**
   * The field name
   */
  name: string
  /**
   * The field id
   */
  id: string
  /**
   * State value for two-way binding
   */
  value: string
  /**
   * The icon displayed in the input element
   */
  icon?: React.ReactNode

  /**
   * change handler for input field
   */
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  /**
   * Loading state of the input component (in cases of data fetching or validation)
   */
  loading?: boolean

  /**
   * Boolean indicating whether to show error styles on the input element
   */
  error?: boolean
  /**
   * Boolean indicating whether to show success styles on the input element
   */
  success?: boolean

  /**
   * id of the input field's wrapper element
   */
  sectionid?: SectionIds

  /**
   * Helper text for the input field
   */
  helper?: React.ReactNode | string
}

/**
 * Reusable text input component
 */
const TextInput = forwardRef((props: InputProps, ref: ForwardedRef<HTMLInputElement>) => {
  return (
      <div
          className={`form-group ${props.loading ? '' : props.error ? 'error' : props.success ? 'success' : ''}`}
          id={props.sectionid}
      >
        <label htmlFor={props.id} className="mb-2 inline-block text-lg font-bold text-gray-900 dark:text-white">
          {props.label}
        </label>
        <div className="icon-input w-full">
          {props.icon && (
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 ">{props.icon}</div>
          )}
          <input
              type={'text'}
              {...props}
              className={`block w-full rounded-lg border border-gray-300 bg-gray-50  p-4 text-lg text-gray-900 ${props.icon ? 'pl-10' : ''} dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:placeholder-opacity-75`}
              placeholder={props.placeholder || ''}
              maxLength={64}
              ref={ref}
          />
          {props.loading ? <span className="form-icon loading"></span> : <span className="form-icon"></span>}
        </div>
        {props.helper}
      </div>
  )
})

export default TextInput
