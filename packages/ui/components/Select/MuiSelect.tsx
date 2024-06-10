import { FormControl, MenuItem, Select } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

type Props = {
  /**
   * The field name
   */
  name: string;
  /**
   * The field id
   */
  id: string;
  /**
   * The field label
   */
  label?: React.ReactNode;

  /**
   * The value binded to field
   */
  value: string;

  /**
   * Options to be rendered in the select menu
   */
  options: { label: string; value: string; disabled?: boolean }[];

  onChange: (e: SelectChangeEvent) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  readOnly?: boolean;
  /**
   * Apply success class
   */
  success?: boolean;

  /**
   * Apply error class
   */
  error?: boolean;

  /**
   * Default disabled option to be displayed at the top of the menu list.
   * @default Select...
   */
  defaultOption?: string
};

const MuiSelect = (props: Props) => {
  return (
    <div
      className={` ${
        props.success ? "success" : props.error ? "error" : ""
      }`}
    >
      {props.label && (
        <label
          htmlFor={props.id}
          className="mb-2.5 font-bold text-gray-900 dark:text-white block"
        >
          {props.label}
        </label>
      )}
      <div className="icon-input">
        <FormControl className="w-full mui-select">
          <Select
            id={props.id}
            name={props.name}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            value={props.value}
            onChange={props.onChange}
            displayEmpty
            onFocus={props.onFocus}
            onBlur={props.onBlur}
            readOnly={props.readOnly}
            IconComponent={ExpandMoreIcon}
          >
            <MenuItem sx={{ fontSize: "18px" }} value="" disabled>
              {props.defaultOption  || "Select..."}
            </MenuItem>
            {props.options.map((option) => (
              <MenuItem
                value={option.value}
                sx={{ fontSize: "18px" }}
                key={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </MenuItem>
            ))}
          </Select>
          <span className="form-icon"></span>
        </FormControl>
      </div>
    </div>
  );
};

export default MuiSelect;
