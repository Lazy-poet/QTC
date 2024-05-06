import { useEffect } from "react";
import CreatableSelect from "react-select/creatable";
import InputHelper from "@qtc-repo/ui/components/Form/InputHelper";
import { THEME } from "@qtc-repo/common/contexts/ThemeContext";

type Props = {
  /**
   * Field label
   */
  label: string;
  /**
   *
   * @returns void
   * function called onChange of the select field
   */
  handleChange: (values: string[]) => void;
  /**
   *
   * @param error a boolean indicating whether the component has error or not
   * @returns void
   * Function called to handle errors in select field
   */
  handleFieldError: (error: boolean) => void;

  /**
   * An array of selected values binded to the component
   */
  value: { label: string; value: string }[];
  /**
   * An array of options to be displayed in the menu
   */
  options: { label: string; value: string }[];

  /**
   * Indicates whether the component should error
   */
  error: boolean;

  /**
   * Indicates whether the component should show success state
   */
  success: boolean;

  /**
   * id to be passed as instanceId to the select component
   */
  id: string;

  /**
   * current theme in use
   */
  theme: THEME;
};
const CustomCreatableSelect = ({
  handleChange,
  handleFieldError,
  value,
  error,
  success,
  options,
  label,
  id,
  theme = THEME.LIGHT,
}: Props) => {
  const valid = !!value?.length;
  useEffect(() => {
    handleFieldError(!valid);
    //eslint-disable-next-line
  }, [valid]);

  return (
    <div>
      <p
        className={`text-lg mb-2 font-bold text-gray-900 dark:text-white ${
          error ? "error" : ""
        }`}
      >
        {label}
      </p>
      <CreatableSelect
        instanceId={id}
        styles={{
          control: (base, state) => ({
            ...base,
            background:
              theme === THEME.LIGHT
                ? state.isFocused
                  ? "#f9fafb"
                  : success
                    ? "#f3faf7"
                    : error
                      ? "#fdf2f2"
                      : "#f9fafb"
                : "#374151",
            color: "#9ca3af",
            border: state.isFocused
              ? "1px solid #3f83f8"
              : success
                ? "1px solid #0e9f6e"
                : error
                  ? "1px solid #f05252"
                  : `1px solid ${theme === THEME.LIGHT ? "#D1D5DB" : "#4B5563"}`,
            boxShadow: "none",
            padding: "5px",
            borderRadius: "8px",
            ":hover": {
              outline: "none",
              transform: state.isFocused ? "none" : "",
              border: state.isFocused
                ? "1px solid #3f83f8"
                : success
                  ? "1px solid #0e9f6e"
                  : error
                    ? "1px solid #f05252"
                    : `1px solid ${theme === THEME.LIGHT ? "#D1D5DB" : "#4B5563"}`,
              boxShadow: "none",
            },
          }),
          input: (base) => ({
            ...base,
            height: "42px",
            fontSize: "18px",
            outline: "none",
            border: "none",
          }),
          menu: (base) => ({
            ...base,
            fontSize: "18px",
            padding: "8px 12px",
            background: theme === THEME.DARK ? "#374151" : "#F9FAFB",
          }),
          option: (base, { isFocused }) => ({
            ...base,
            background: isFocused ? "#CECECE" : "transparent",
            color: isFocused
              ? "#101010"
              : theme === THEME.DARK
                ? "#FFFFFF"
                : "#111827",
            paddingLeft: "2px",
          }),
          multiValue: (base) => ({
            ...base,
            background: theme === THEME.LIGHT ? "#E1EFFE" : "#233876",
            color: theme === THEME.LIGHT ? "#1E429F" : "#A4CAFE",
            padding: "6px 12px",
            borderRadius: "20px",
            "> div:first-child": {
              padding: 0,
              paddingLeft: 0,
            },
          }),
          multiValueRemove: (base) => ({
            ...base,
            background: theme === THEME.LIGHT ? "#A4CAFE" : "#1F2937",
            height: "20px",
            width: "20px",
            borderRadius: "50%",
            margin: "auto 0px auto 8px",
            padding: 0,
            display: "grid",
            placeItems: "center",
            ":hover": {
              background: theme === THEME.LIGHT ? "#C3DDFD" : "#1C64F2",
            },
          }),

          multiValueLabel: (base) => ({
            ...base,
            color: theme === THEME.LIGHT ? "#1E429F" : "#A4CAFE",
            fontSize: "18px",
            fontWeight: 500,
          }),
          placeholder: (base) => ({
            ...base,
            marginLeft: "5px",
            fontSize: "18px",
            color: "#6B7280",
            opacity: theme === THEME.DARK ? 0.75 : 0.25,
            "@media (min-width: 640px)": {
              fontSize: "18px",
            },
          }),
        }}
        formatCreateLabel={(val) => <span>create new &ldquo;{val}&rdquo;</span>}
        value={value}
        onChange={(values) => handleChange(values.map(({ value }) => value))}
        isMulti
        options={options}
      />
      <InputHelper
        error={error}
        text="Select an option from the dropdown or type to search. You can also create a new option by typing and selecting 'Create new'"
      />
    </div>
  );
};

export default CustomCreatableSelect;
