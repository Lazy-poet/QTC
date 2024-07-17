import { useState, ReactNode } from 'react'
import './checkbox.css'
export type Props = {
  /**
   *
   * @param checked - boolean value indicating checked status of the checkbox
   * @returns void
   * onChange function triggered when checkbox state is changed
   */
  onChange: (checked: boolean) => void
  /**
   * @defaultValue false
   * State value binded to the checkbox's `checked` attribute
   */
  checked: boolean

  /**
   * id of checkbox input.
   * @defaultValue ""
   */
  id: string
  /**
   * boolean value indicating whether the checkbox should error or not
   */
  error: boolean
  /**
   * Checkbox label
   */
  label: ReactNode
}

const Checkbox = (props: Props) => {
  const [checked, setChecked] = useState<boolean>(props.checked)
  return (
    <div className="flex items-start">
      <input
        id={props.id}
        type="checkbox"
        checked={props.checked}
        className={`checkbox-item h-4 w-4 rounded border-gray-300 bg-gray-100 focus:ring-2 dark:border-gray-600 dark:bg-gray-700 ${
          props.error ? 'error' : 'focus:ring-blue-500 dark:focus:ring-blue-600'
        } cursor-pointer  text-blue-600 dark:ring-offset-gray-800`}
        onChange={e => {
          setChecked(e.target.checked)
          props.onChange(e.target.checked)
        }}
      />
      <label
        htmlFor={props.id}
        className={`-my-0.5 ml-2 w-fit cursor-pointer text-sm font-medium  ${props.error ? 'text-red-600 dark:text-red-500' : 'text-gray-500 dark:text-gray-300'}`}
      >
        {props.label}
      </label>
    </div>
  )
}

export default Checkbox
