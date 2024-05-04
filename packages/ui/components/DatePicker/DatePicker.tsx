import React, { useEffect, useState, useRef } from "react";
import { FormControl, MenuItem, Select } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InputHelper from "@qtc-repo/ui/components/Form/InputHelper";
import { SelectChangeEvent } from "@mui/material/Select";
import dayjs from "dayjs";
import { useThemeContext, THEME } from "@qtc-repo/common/contexts/ThemeContext";
import { DateField } from "@mui/x-date-pickers/DateField";

type Props = {
  /**
   *
   * @param name name by which component's state will be updated for two-way binding
   * @param value value component is binded to
   * @returns void
   * Function called to update state value binded to component
   */
  handleFormChange: (
    name: "day" | "month" | "year" | string,
    value: string
  ) => void;
  /**
   * Minimum allowed year
   */
  minYear: number;
  /**
   * Maximum allowed year
   */
  maxYear: number;

  /**
   * Value binded to component input
   */
  value: Record<"day" | "month" | "year", string>;

  /**
   * object indicating whether fields have been interacted with or not
   */
  firstEvents: Record<"day" | "month" | "year", boolean>;
  /**
   *
   * @param error a boolean indicating whether the component has error or not
   * @returns void
   * Function called to handle errors in dob fields
   */
  handleFieldError: (error: boolean) => void;

  /**
   * @ignore
   */
  readOnly?: boolean;
};

const DatePicker = ({
  handleFormChange,
  minYear,
  maxYear,
  value,
  firstEvents,
  handleFieldError,
  readOnly,
}: Props) => {
  const [Dates, setDates] = useState<string[]>([]);
  const Months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const [Years, setYears] = useState<string[]>([]);
  const [inputFocused, setInputFocused] = useState({
    day: false,
    month: false,
    year: false,
  });
  const handleMUISelectChange = (e: SelectChangeEvent) => {
    handleFormChange(e.target.name, e.target.value);
  };
  useEffect(() => {
    const _dates = [];
    for (let d = 1; d <= 31; d++) {
      _dates.push(("0" + d).slice(-2));
    }
    setDates(_dates);
    const _years = [];
    for (let y = maxYear; y >= minYear; y--) {
      _years.push(y.toString());
    }
    setYears(_years);
  }, [maxYear, minYear]);

  const valid_year =
    value?.year && +value?.year >= minYear && +value?.year <= maxYear;

  useEffect(() => {
    const valid = value?.day && value?.month && valid_year;
    handleFieldError(!valid);
  }, [value]);

  return (
    <>
      <div
        className={`w-full mb-2 ${
          firstEvents?.day || firstEvents?.month || firstEvents?.year
            ? ""
            : value?.day && value?.month && valid_year
              ? "success"
              : "error"
        }`}
      >
        <label
          htmlFor="birthday"
          className="block text-lg font-bold text-gray-900 dark:text-white"
        >
          Date of birth
        </label>
      </div>
      <div className={"block sm:hidden w-full col-span-2"}>
        <MobileDatePicker
          firstEvents={firstEvents}
          handleFormChange={handleFormChange}
          maxYear={maxYear}
          minYear={minYear}
          handleFieldError={handleFieldError}
          value={value}
          readOnly={readOnly}
        />
      </div>
      <div id="birthday" className="hidden sm:grid gap-5 sm:grid-cols-3">
        <div className="grid gap-5 grid-cols-2 sm:col-span-2">
          <div
            className={
              firstEvents?.day
                ? ""
                : value?.day
                  ? "success"
                  : inputFocused?.day
                    ? ""
                    : "error"
            }
          >
            <div className="icon-input">
              <FormControl className="w-full mui-select">
                <Select
                  id="day"
                  name="day"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  value={value?.day}
                  onChange={(e) => handleMUISelectChange(e)}
                  displayEmpty
                  IconComponent={ExpandMoreIcon}
                  onFocus={() =>
                    setInputFocused((prev) => ({ ...prev, day: true }))
                  }
                  onBlur={() =>
                    setInputFocused({ ...inputFocused, day: false })
                  }
                  readOnly={readOnly}
                >
                  <MenuItem value="" disabled sx={{ fontSize: "18px" }}>
                    Select...
                  </MenuItem>
                  {Dates &&
                    Dates.map((item: string, index: number) => (
                      <MenuItem
                        key={index}
                        value={item}
                        sx={{ fontSize: "18px" }}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
                <span className="form-icon"></span>
              </FormControl>
            </div>
            {!value?.day && !firstEvents?.day && !inputFocused?.day ? (
              <InputHelper text="Select day" error />
            ) : (
              <InputHelper text="Day" />
            )}
          </div>
          <div
            className={
              firstEvents?.month
                ? ""
                : value?.month
                  ? "success"
                  : inputFocused?.month
                    ? ""
                    : "error"
            }
          >
            <div className="icon-input">
              <FormControl className="w-full mui-select">
                <Select
                  id="month"
                  name="month"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  value={value?.month}
                  onChange={(e) => handleMUISelectChange(e)}
                  onFocus={() =>
                    setInputFocused((prev) => ({
                      ...prev,
                      month: true,
                    }))
                  }
                  onBlur={() =>
                    setInputFocused({ ...inputFocused, month: false })
                  }
                  displayEmpty
                  IconComponent={ExpandMoreIcon}
                  readOnly={readOnly}
                >
                  <MenuItem value="" disabled sx={{ fontSize: "18px" }}>
                    Select...
                  </MenuItem>
                  {Months &&
                    Months.map((item: string, index: number) => (
                      <MenuItem
                        key={index}
                        value={("0" + (index + 1)).slice(-2)}
                        sx={{ fontSize: "18px" }}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
                <span className="form-icon"></span>
              </FormControl>
            </div>
            {!value?.month && !firstEvents?.month && !inputFocused?.month ? (
              <InputHelper text="Select month" error />
            ) : (
              <InputHelper text="Month" />
            )}
          </div>
        </div>

        <div
          className={
            firstEvents?.year
              ? ""
              : valid_year
                ? "success"
                : inputFocused?.year
                  ? ""
                  : "error"
          }
        >
          <div className="icon-input">
            <FormControl className="w-full mui-select">
              <Select
                id="year"
                name="year"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                value={
                  +value?.year < minYear || +value?.year > maxYear
                    ? ""
                    : value?.year
                }
                onChange={(e) => handleMUISelectChange(e)}
                onFocus={() =>
                  setInputFocused((prev) => ({ ...prev, year: true }))
                }
                onBlur={() => setInputFocused({ ...inputFocused, year: false })}
                displayEmpty
                IconComponent={ExpandMoreIcon}
                readOnly={readOnly}
              >
                <MenuItem value="" disabled sx={{ fontSize: "18px" }}>
                  Select...
                </MenuItem>
                {Years &&
                  Years.map((item: string, index: number) => (
                    <MenuItem
                      key={index}
                      value={item}
                      sx={{ fontSize: "18px" }}
                    >
                      {item}
                    </MenuItem>
                  ))}
              </Select>
              <span className="form-icon"></span>
            </FormControl>
          </div>
          {!value?.year && !firstEvents?.year && !inputFocused?.year ? (
            <InputHelper text="Select year" error />
          ) : (
            <InputHelper text="Year" />
          )}
        </div>
      </div>
    </>
  );
};

const MobileDatePicker = (props: Props) => {
  const { theme } = useThemeContext();

  const [hasError, setHasError] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const { day, month, year } = props.value || {};

  const handleMobileDOBChange = (val: dayjs.Dayjs | null, context: any) => {
    if (!val) return;
    const day = val.get("date");
    const month = val.get("month") + 1;
    const year = val.get("year");
    const obj = {} as Record<string, any>;
    if (!day || !month || !year) {
      setHasError(true);
    }
    obj.day = day ? ("0" + day).slice(-2) : "";
    obj.month = month ? ("0" + month).slice(-2) : "";
    obj.year = year ? year.toString() : "";
    props.handleFormChange("day", obj.day);
    props.handleFormChange("year", obj.year);
    props.handleFormChange("month", obj.month);

    if (context.validationError) {
      setHasError(true);
    } else {
      setHasError(false);
    }
  };

  useEffect(() => {
    props.handleFieldError(hasError);
  }, [hasError]);

  useEffect(() => {
    const { day, month, year } = props.value || {};
    const error =
      !day || !month || !year || +year < props.minYear || +year > props.maxYear;
    setHasError(error);
    props.handleFieldError(error);
  }, [props.value]);
  const inputRef = useRef<HTMLInputElement>(null);

  // WORKAROUND TO ENFORCE NUMERIC INPUT IN ALL FIELDS
  useEffect(() => {
    if (!inputRef.current) return;
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "inputmode"
        ) {
          const inputmode = inputRef.current?.getAttribute?.("inputmode");
          if (inputmode !== "numeric" && inputRef.current) {
            inputRef.current.inputMode = "numeric";
          }
        }
      });
    });
    observer.observe(inputRef.current, {
      attributes: true,
    });
    return () => {
      observer.disconnect();
    };
  }, []);
  return (
    <div
      className={props.firstEvents?.day ? "" : !hasError ? "success" : "error"}
    >
      <div className="icon-input w-full">
        <DateField
          color="error"
          format="DD MMMM, YYYY"
          onChange={handleMobileDOBChange}
          className={`icon-input ${isEmpty ? "empty" : ""}`}
          inputRef={inputRef}
          readOnly={props.readOnly}
          inputProps={{
            onBlur: (e) => {
              const empty = e.target.value === "DD MMMM, YYYY";
              setIsEmpty(empty);
            },
          }}
          sx={{
            ".MuiInputBase-root": {
              outline: "none",
              padding: 0,
              border: "none",
              "& fieldset.MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            },
            ".MuiInputBase-input": {
              padding: "16px",
              borderRadius: "8px",
              fontSize: "18px",
              background: `1px solid ${theme === THEME.DARK ? "#4b5563" : "#D1D5DB"} !important`,
              border: `1px solid ${theme === THEME.DARK ? "#4b5563" : "#D1D5DB"} !important`,
              "&:focus": {
                border: "1px solid #1c64f2 !important",
              },
              "&::placeholder": {
                color: "red !important",
              },
            },
          }}
          minDate={dayjs(`${props.minYear}/01/01`)}
          maxDate={dayjs(`${props.maxYear}/12/31`)}
          fullWidth
          value={dayjs(`${month}/${day}/${year}`)}
          shouldRespectLeadingZeros={false}
        />
        <span className="form-icon"></span>
      </div>
    </div>
  );
};

export default DatePicker;
