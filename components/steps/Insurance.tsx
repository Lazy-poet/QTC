import {useSystemValues} from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import {ChangeEvent, useEffect, useState} from "react";
import {toast} from "sonner";
import {STEP, ToastError} from "@/libs/constants";

const isNino = require("is-national-insurance-number");

const Insurance = () => {
    const {setStepValid, step, userData, firstEvents, handleFormChange} = useSystemValues();
    const [showInput, setShowInput] = useState(false);
    const [focused, setFocused] = useState(false);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        //accept only letters and numbers
        let {name, value} = e.target;
        value = value.toUpperCase().trim();

        const regex = /^[A-Z]{0,2}$|^[A-Z]{2}\d{1,6}$|^[A-Z]{2}\d{6}[A-Z]{1}$/;
        if (value.length && !regex.test(value)) {
            return;
        }
        handleFormChange(name, value);
    };
    const valid = userData.insurance && isNino(userData.insurance);
    useEffect(() => {
        if (step !== STEP.INSURANCE) return
        setStepValid(prev => ({...prev, [STEP.INSURANCE]: valid}))
        if (valid) {
            toast.dismiss(ToastError.INSURANCE)
        }
        //eslint-disable-next-line
    }, [step, valid]);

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
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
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
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                >
                                    <path d="M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                                    <path d="M10 13c4.97 0 9-2.686 9-6s-4.03-6-9-6-9 2.686-9 6 4.03 6 9 6Z"/>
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
                                className={`w-5 h-5 text-gray-500 dark:text-gray-400 ${
                                    !firstEvents.insurance &&
                                    !(userData.insurance && isNino(userData.insurance)) &&
                                    !focused &&
                                    "error"
                                }`}
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 18 20"
                            >
                                <path
                                    d="m17.351 3.063-8-3a1.009 1.009 0 0 0-.7 0l-8 3A1 1 0 0 0 0 4a19.394 19.394 0 0 0 8.47 15.848 1 1 0 0 0 1.06 0A19.394 19.394 0 0 0 18 4a1 1 0 0 0-.649-.937Zm-3.644 4.644-5 5A1 1 0 0 1 8 13c-.033 0-.065 0-.1-.005a1 1 0 0 1-.733-.44l-2-3a1 1 0 0 1 1.664-1.11l1.323 1.986 4.138-4.138a1 1 0 0 1 1.414 1.414h.001Z"/>
                            </svg>
                        </div>
                        <input
                            type={showInput ? "text" : "password"}
                            name="insurance"
                            id="insurance"
                            placeholder="e.g. AB123456C"
                            className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full pl-10 p-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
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
