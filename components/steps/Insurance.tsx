import {useSystemValues} from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import {ChangeEvent, useEffect, useState} from "react";
import {toast} from "sonner";
import {STEP, ToastError} from "@/libs/constants";
import TextInput from "@/components/TextInput";

const isNino = require("is-national-insurance-number");

const Insurance = () => {
    const {setStepValid, step, userData, firstEvents, handleFormChange} = useSystemValues();
    const [focused, setFocused] = useState(false);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        //accept only letters and numbers
        let {name, value} = e.target;
        value = value.toUpperCase().trim().replace(/-/g, '');

        const regex = /^[A-Z]{0,2}$|^[A-Z]{2}\d{1,6}$|^[A-Z]{2}\d{6}[A-Z]{1}$/;
        if (value.length && !regex.test(value)) {
            return;
        }
        handleFormChange(name, value);
    };
    const valid = !!(userData.insurance && isNino(userData.insurance.replace(/-/g, '')));

    useEffect(() => {
        if (focused) {
            handleFormChange('insurance', userData.insurance.replace(/-/g, ''))
        } else {
            if (valid) {
                handleFormChange('insurance', userData.insurance.replace(/-/g, '').split("").reduce((result, val, i) => {
                    if (i % 2 === 1) result += val + '-'
                    else result += val
                    return result
                }, ""))

            }
        }
    }, [focused, valid]);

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
                        : userData.insurance && isNino(userData.insurance.replace(/-/g, ''))
                            ? "success"
                            : focused
                                ? ""
                                : "error"
                }`}
            >
                <TextInput label={"National Insurance number"} icon={<svg
                    className={`w-5 h-5 text-gray-500 dark:text-gray-400 ${
                        !firstEvents.insurance &&
                        !(userData.insurance && isNino(userData.insurance.replace(/-/g, ''))) &&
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
                </svg>}
                           type="text"
                           name="insurance"
                           id="insurance"
                           placeholder="e.g. AB123456C"
                           value={userData.insurance}
                           onChange={handleInputChange}
                           onFocus={() => setFocused(true)}
                           onBlur={() => setFocused(false)}
                />
                {firstEvents.insurance ? (
                    <InputHelper
                        text="You can find your NI number on your payslip, P60, or any letters
            sent to you by HMRC relating to tax and benefits."
                    />
                ) : (!userData.insurance || !isNino(userData.insurance.replace(/-/g, ''))) && !focused ? (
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
