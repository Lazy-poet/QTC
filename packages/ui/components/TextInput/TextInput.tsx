import { SectionIds } from '@qtc-repo/common/constants'
import { Input } from '@qtc-repo/ui/components/shadcn/input'
import { ChangeEvent, ForwardedRef, forwardRef } from 'react'

export type InputProps = Omit<React.HTMLProps<HTMLInputElement>, 'className' | 'onChange'> & {
  /**
   * The Input label
   */
  label?: string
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
const TextInput = forwardRef(
  (
    { sectionid, loading, error, success, icon, helper, placeholder, label, ...props }: InputProps,
    ref: ForwardedRef<HTMLInputElement>
  ) => {
    return (
      <div className={`form-group ${loading ? '' : error ? 'error' : success ? 'success' : ''}`} id={sectionid}>
        {label && (
          <label htmlFor={props.id} className="mb-2 inline-block text-lg font-bold text-gray-900 dark:text-white">
            {label}
          </label>
        )}
        <div className="icon-input w-full">
          {icon && <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 ">{icon}</div>}
          <Input
            type={'text'}
            {...props}
            className={`block w-full rounded-lg border border-gray-300 bg-gray-50  p-4 text-lg text-gray-900 ${icon ? 'pl-10' : ''} dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:placeholder-opacity-75`}
            placeholder={placeholder || ''}
            maxLength={64}
            ref={ref}
          />
          {loading ? (
            <svg
              aria-hidden="true"
              className="form-icon h-8 w-8 animate-spin fill-blue-600 text-gray-200 dark:text-gray-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
          ) : (
            <span className="form-icon"></span>
          )}
        </div>
        {helper}
      </div>
    )
  }
)

export default TextInput
