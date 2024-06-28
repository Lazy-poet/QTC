import { useState, ReactNode } from "react";
import './checkbox.css'
type Props = {
  /**
   *
   * @param checked boolean value indicating checked status of the checkbox
   * @returns void
   * onChange function triggered when checkbox state is changed
   */
  onChange: (checked: boolean) => void;
  /**
   * @default false
   * State value binded to the checkbox's `checked` attribute
   */
  checked: boolean;

  /**
   * id of checkbox input.
   * @default ""
   */
  id: string;
  /**
   * boolean value indicating whether the checkbox should error or not
   */
  error: boolean;
  /**
   * Checkbox label
   */
  label: ReactNode;
};

const Checkbox = (props: Props) => {
  const [checked, setChecked] = useState<boolean>(props.checked);
  return (
    <div
      className="flex items-start w-fit"
      onClick={() => {
        props.onChange(!checked);
        setChecked(!checked);
      }}
    >
      <input
        id={props.id}
        type="checkbox"
        checked={props.checked}
        className={`checkbox-item w-4 h-4 focus:ring-2 rounded dark:bg-gray-700 bg-gray-100 border-gray-300 dark:border-gray-600 ${
          props.error ? "error" : "focus:ring-blue-500 dark:focus:ring-blue-600"
        } text-blue-600  dark:ring-offset-gray-800 cursor-pointer`}
        onChange={(e) => {
          setChecked(e.target.checked);
        }}
      />
      <label
        htmlFor={props.id}
        className={`cursor-pointer ml-2 -my-0.5 text-sm font-medium  ${props.error ? "text-red-600 dark:text-red-500" : "text-gray-500 dark:text-gray-300"}`}
        onClick={(e) => e.preventDefault()}
      >
        {props.label}
      </label>
    </div>
  );
};

export default Checkbox;
