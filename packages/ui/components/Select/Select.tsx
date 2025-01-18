import { SelectChangeEvent } from '@mui/material'
import {
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
  Select,
  SelectLabel,
} from '@qtc-repo/ui/components/shadcn/select'

export type Props = {
  /**
   * The field name
   */
  name: string
  /**
   * The field id
   */
  id: string
  /**
   * The field label
   */
  label?: React.ReactNode

  /**
   * The value binded to field
   */
  value: string

  /**
   * Options to be rendered in the select menu
   */
  options: { label: string; value: string; disabled?: boolean }[]

  onChange: (e: SelectChangeEvent) => void
  onFocus?: () => void
  onBlur?: () => void
  readOnly?: boolean
  /**
   * Apply success class
   */
  success?: boolean

  /**
   * Apply error class
   */
  error?: boolean

  /**
   * Default disabled option to be displayed at the top of the menu list.
   * @defaultValue Select...
   */
  defaultOption?: string
}

const CustomSelect = (props: Props) => {
  return (
    <div data-testid="shadcn-select-main" className={`${props.success ? 'success' : props.error ? 'error' : ''}`}>
      <div className="icon-input">
        {props.options.length && (
          <Select
            value={props.value}
            onValueChange={value => props.onChange({ target: { value, name: props.name } } as SelectChangeEvent)}
          >
            <SelectTrigger
              onFocus={props.onFocus}
              onBlur={props.onBlur}
              data-testid="select-dropdown"
              id={props.id}
              name={props.name}
              aria-label={props.name}
              className={`rounded-lg border border-gray-300 bg-gray-50 text-lg text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:focus:border-blue-500 dark:focus:ring-blue-500 ${
                props.success
                  ? 'input-success'
                  : props.error
                    ? 'input-error'
                    : 'border-gray-300 bg-gray-50 text-gray-500 text-opacity-25 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:text-opacity-100'
              }`}
            >
              <SelectValue placeholder={props.defaultOption || 'Select...'} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>{props.label}</SelectLabel>
                {props.options.map(option => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    className="w-full px-4 py-1.5 text-lg leading-10 "
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      </div>
    </div>
  )
}

export default CustomSelect
