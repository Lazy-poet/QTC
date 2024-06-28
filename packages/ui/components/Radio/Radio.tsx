import { ReactNode } from "react";
import './radio.css'
export type Props = {
  /**
   * onChange function triggered when radio is checked
   */
  onChange: () => void;
  /**
   * @default false
   * State value binded to the radio's `checked` attribute
   */
  checked: boolean;
  /**
   * id of radio input.
   * @default ""
   */
  id: string;
  /**
   * boolean value indicating error state of radio input
   */
  error: boolean;
  /**
   * Radio input label
   */
  label: ReactNode;
  /**
   * Radio input name
   */
  name: string;
};

const Radio = (props: Props) => {
  return (
    <label
      htmlFor={props.id}
      className={`radio-wrapper icon-input cursor-pointer flex items-center p-5 pr-10 border border-gray-200 rounded-lg dark:border-gray-700 ${
        props.error ? "error" : props.checked ? "success" : ""
      }`}
    >
      <span className="form-icon"></span>
      <input
        id={props.id}
        type="radio"
        name={props.name}
        className={`w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600 ${props.checked ? "" : "radio-hover"}`}
        checked={props.checked}
        onChange={(e) => {
          if (!e.target.checked) return;
          props.onChange();
        }}
      />
      <span className="ml-4 w-full text-lg font-medium">{props.label}</span>
    </label>
  );
};


export default Radio;
