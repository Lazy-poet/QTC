import { useSystemValues } from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import { ChangeEvent, useState } from "react";

const isNino = require("is-national-insurance-number");

const Insurance = () => {
  const { userData, firstEvents, handleFormChange } = useSystemValues();
  const [showInput, setShowInput] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    //accept only letters and numbers
    let { name, value } = e.target;
    value = value.toUpperCase().trim();

    const regex = /^[A-Z]{0,2}$|^[A-Z]{2}\d{1,6}$|^[A-Z]{2}\d{6}[A-Z]{1}$/;
    if (value.length && !regex.test(value)) {
      return;
    }
    handleFormChange(name, value);
  };

  return (
    <div className="grid gap-5 mt-6 mb-5 sm:grid-cols-2">
      <div
        className={`form-group sm:col-span-2 ${
          firstEvents.insurance
            ? ""
            : userData.insurance && isNino(userData.insurance)
            ? "success"
            : focused
            ? ""
            : "error"
        }`}
      >
        <div className="flex justify-between items-center">
          <label
            htmlFor="insurance"
            className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
          >
            National Insurance number
          </label>
          <div
            className="flex gap-2 items-center mb-2 cursor-pointer font-semibold text-gray-900 dark:text-white"
            onClick={() => {
              setShowInput(!showInput);
            }}
          >
            {showInput ? (
              <svg
                className="w-5 h-5 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 18"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M1.933 10.909A4.357 4.357 0 0 1 1 9c0-1 4-6 9-6m7.6 3.8A5.068 5.068 0 0 1 19 9c0 1-3 6-9 6-.314 0-.62-.014-.918-.04M2 17 18 1m-5 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 14"
              >
                <g
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                >
                  <path d="M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                  <path d="M10 13c4.97 0 9-2.686 9-6s-4.03-6-9-6-9 2.686-9 6 4.03 6 9 6Z" />
                </g>
              </svg>
            )}
            {showInput ? "Hide" : "Show"}
          </div>
        </div>
        <div className="flex">
          <div className="icon-input w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                viewBox="0 0 16 18"
                className={`w-5 h-5 text-gray-500 dark:text-gray-400 ${
                  !firstEvents.insurance &&
                  !(userData.insurance && isNino(userData.insurance)) &&
                  !focused &&
                  "error"
                }`}
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0.166 3.999C3.06114 3.963 5.84481 2.87746 8 0.944C10.155 2.87782 12.9387 3.96373 15.834 4C15.944 4.65 16 5.32 16 6.001C16 11.226 12.66 15.671 8 17.318C3.34 15.67 0 11.225 0 6C0 5.318 0.0569999 4.65 0.166 3.999ZM11.707 7.707C11.8892 7.5184 11.99 7.2658 11.9877 7.0036C11.9854 6.7414 11.8802 6.49059 11.6948 6.30518C11.5094 6.11977 11.2586 6.0146 10.9964 6.01233C10.7342 6.01005 10.4816 6.11084 10.293 6.293L7 9.586L5.707 8.293C5.5184 8.11084 5.2658 8.01005 5.0036 8.01233C4.7414 8.0146 4.49059 8.11977 4.30518 8.30518C4.11977 8.49059 4.0146 8.7414 4.01233 9.0036C4.01005 9.2658 4.11084 9.5184 4.293 9.707L6.293 11.707C6.48053 11.8945 6.73484 11.9998 7 11.9998C7.26516 11.9998 7.51947 11.8945 7.707 11.707L11.707 7.707Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <input
              type={showInput ? "text" : "password"}
              name="insurance"
              id="insurance"
              placeholder="e.g. AB123456C"
              className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full pl-10 p-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              required
              maxLength={9}
              value={userData.insurance}
              onChange={handleInputChange}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            <span className="form-icon"></span>
          </div>
        </div>
        {firstEvents.insurance ? (
          <InputHelper
            text="You can find your NI number on your payslip, P60, or any letters
            sent to you by HMRC relating to tax and benefits."
          />
        ) : (!userData.insurance || !isNino(userData.insurance)) && !focused ? (
          <InputHelper
            text="Please provide a valid National Insurance (NI) number"
            error
          />
        ) : (
          <InputHelper
            text=" You can find your NI number on your payslip, P60, or any letters
            sent to you by HMRC relating to tax and benefits."
          />
        )}
      </div>
    </div>
  );
};

export default Insurance;
