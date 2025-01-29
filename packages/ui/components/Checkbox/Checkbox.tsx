import { useState, ReactNode } from 'react'
import './checkbox.css'
import { Checkbox as ChkBox } from '../shadcn/checkbox'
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
      <ChkBox
        checked={checked}
        onCheckedChange={checked => {
          setChecked(checked as boolean)
          props.onChange && props.onChange(checked as boolean)
        }}
        className="border-gray-300 bg-gray-100 data-[state=checked]:bg-blue-600 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:data-[state=checked]:bg-blue-600"
      />
      <label
        htmlFor={props.id}
        className={`-my-0.5 ml-2 w-fit cursor-pointer text-sm font-medium  ${props.error ? 'text-red-600 dark:text-red-500' : 'text-gray-500 dark:text-gray-300'}`}
        onClick={() => {
          setChecked(!checked)
          props.onChange && props.onChange(!checked)
        }}
      >
        {props.label}
      </label>
    </div>
  )
}

export default Checkbox
