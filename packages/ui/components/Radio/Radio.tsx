import { ReactNode } from 'react'
import './radio.css'
export type Props = {
  /**
   * onChange function triggered when radio is checked
   */
  onChange: () => void
  /**
   * @defaultValue false
   * State value binded to the radio's `checked` attribute
   */
  checked: boolean
  /**
   * id of radio input.
   * @defaultValue ""
   */
  id: string
  /**
   * boolean value indicating error state of radio input
   */
  error: boolean
  /**
   * Radio input label
   */
  label: ReactNode
  /**
   * Radio input name
   */
  name: string
}

const Radio = (props: Props) => {
  return (
    <label
      htmlFor={props.id}
      className={`radio-wrapper icon-input flex cursor-pointer items-center rounded-lg border border-gray-200 p-5 pr-10 dark:border-gray-700 ${
        props.error ? 'error' : props.checked ? 'success' : ''
      }`}
    >
      <span className="form-icon"></span>
      <input
        id={props.id}
        type="radio"
        name={props.name}
        className={`h-4 w-4 border-gray-300 bg-gray-100 text-blue-600 dark:border-gray-600 dark:bg-gray-700 dark:ring-offset-gray-800 ${props.checked ? '' : 'radio-hover'}`}
        checked={props.checked}
        onChange={e => {
          if (!e.target.checked) return
          props.onChange()
        }}
      />
      <span className="ml-4 w-full text-lg font-medium">{props.label}</span>
    </label>
  )
}

export default Radio
