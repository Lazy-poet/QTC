import { useEffect, useRef } from "react";
import AutoNumeric from "autonumeric";
import InputHelper from "@qtc-repo/ui/components/Form/InputHelper";
import TextInput, {
  InputProps,
} from "@qtc-repo/ui/components/TextInput/TextInput";

type Props = {
  /**
   * Currency symbol to be appended at the start of input component
   * @default ￡
   * */
  currencySymbol: string;
  //  * below props added to exclude icon prop in InputProps from storybook propsTable
  /**
   * @ignore
   */
  icon?: undefined;
  /**
   * @ignore
   */
  loading?: undefined;
  /**
   * @ignore
   */
  sectionId?: undefined;
} & InputProps;

const CurrencyTextField = (props: Omit<Props, "">) => {
  const input = useRef<HTMLInputElement>(null);
  const autonumeric = useRef<any>();

  useEffect(() => {
    if (!input.current) return;
    autonumeric.current = new AutoNumeric(input.current, null, {
      ...(props as any).preDefined,
      onChange: undefined,
      onFocus: undefined,
      onBlur: undefined,
      onKeyPress: undefined,
      onKeyUp: undefined,
      onKeyDown: undefined,
      watchExternalChanges: true,
      unformatOnHover: false,
      maximumValue: "100000",
      minimumValue: "0",
      modifyValueOnWheel: false,
      selectOnFocus: false,
      caretPositionOnFocus: "decimalLeft",
      emptyInputBehavior: "null",
    });

    return () => {
      if (autonumeric.current) {
        autonumeric.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!props.value) {
      autonumeric.current.set(null);
    }
  }, [props.value]);

  const callEventHandler = (
    event: any,
    eventName: "onChange" | "onFocus" | "onBlur" | "onKeyUp"
  ) => {
    if (!props[eventName]) return;
    (props[eventName] as any)!(event, getValue());
  };
  const getValue = () => {
    if (!autonumeric.current) return;
    return autonumeric.current.getNumber();
  };

  return (
    <TextInput
      type="tel"
      name="currency"
      id={props.id}
      placeholder={props.placeholder || "Enter Total Amount"}
      required
      maxLength={64}
      ref={input}
      value={props.value}
      onChange={(e) => callEventHandler(e, "onChange")}
      onFocus={(e) => callEventHandler(e, "onFocus")}
      onBlur={(e) => callEventHandler(e, "onBlur")}
      onKeyUp={(e) => callEventHandler(e, "onKeyUp")}
      autoComplete="off"
      label={props.label}
      icon={
        <span
          className="
        text-lg text-gray-400 text-center 
         bg-transparent dark:text-gray-400 dark:border-gray-600
        "
        >
          {props.currencySymbol}
        </span>
      }
      helper={
        <span className="text-gray-900 dark:text-white">{props.helper}</span>
      }
      error={props.error}
      success={props.success}
    />
  );
};

export default CurrencyTextField;
