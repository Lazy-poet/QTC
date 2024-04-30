import { SectionIds } from "@qtc-repo/common/constants";
import { ChangeEvent, forwardRef, ForwardedRef } from "react";

export type InputProps = Omit<
  React.HTMLProps<HTMLInputElement>,
  "className" | "onChange"
> & {
  /**
   * The Input label
   */
  label: string;
  /**
   * The field name
   */
  name: string;
  /**
   * The field id
   */
  id: string;
  /**
   * State value for two-way binding
   */
  value: string;
  /**
   * The icon displayed in the input element
   */
  icon?: React.ReactNode;

  /**
   * change handler for input field
   */
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Loading state of the input component (in cases of data fetching or validation)
   */
  loading?: boolean;

  /**
   * Boolean indicating whether to show error styles on the input element
   */
  error?: boolean;
  /**
   * Boolean indicating whether to show succeess styles on the input element
   */
  success?: boolean;

  /**
   * id of the input field's wrapper element
   */
  sectionId?: SectionIds;

  /**
   * Helper text for the input field
   */
  helper?: React.ReactNode | string;
};

/**
 * Reusable text input component
 */
const TextInput = forwardRef(
  (props: InputProps, ref: ForwardedRef<HTMLInputElement>) => {
    return (
      <div
        className={`form-group ${props.loading ? "" : props.error ? "error" : props.success ? "success" : ""}`}
        id={props.sectionId}
      >
        <label
          htmlFor={props.id}
          className="inline-block mb-2 text-lg font-bold text-gray-900 dark:text-white"
        >
          {props.label}
        </label>
        <div className="icon-input w-full">
          {props.icon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none ">
              {props.icon}
            </div>
          )}
          <input
            type={"text"}
            {...props}
            className={`bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-4 ${props.icon ? "pl-10" : ""} dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white`}
            placeholder={props.placeholder || ""}
            required
            maxLength={64}
            ref={ref}
          />
          {props.loading ? (
            <span className="form-icon loading"></span>
          ) : (
            <span className="form-icon"></span>
          )}
        </div>
        {props.helper}
      </div>
    );
  }
);

export default TextInput;
