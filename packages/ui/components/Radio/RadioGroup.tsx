import { ReactNode, forwardRef, ForwardedRef } from "react";

type RadioGroupProps = {
  /**
   * Radio group label
   */
  label: string;
  /**
   * Radio elements to be grouped
   */
  children: ReactNode;
  /**
   * id for radio group section
   */
  id?: string;
  /**
   * boolean value indicating success state for radio group
   */
  success: boolean;
  /**
   * boolean value indicating error state for radio group
   */
  error: boolean;
  /**
   * helper text for radio group
   */
  helper: ReactNode;
};
const RadioGroup = forwardRef(
  (props: RadioGroupProps, ref: ForwardedRef<HTMLDivElement>) => {
    return (
      <div className={`form-group sm:col-span-2`} ref={ref} id={props.id}>
        <label
          htmlFor="employer"
          className={`block mb-2 text-lg font-bold text-gray-900 dark:text-white ${
            props.error
              ? "error"
              : props.success
                ? "text-green-700 dark:text-green-700"
                : ""
          }`}
        >
          {props.label}
        </label>

        <div className="flex flex-col w-full gap-3 text-gray-500 dark:text-gray-400">
          {props.children}
        </div>
        {props.helper}
      </div>
    );
  }
);
export default RadioGroup;
