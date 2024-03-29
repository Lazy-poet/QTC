import {useSystemValues} from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import {useEffect, useRef} from "react";
import {STEP, ToastError} from "@/libs/constants";
import {toast} from "sonner";
import {SectionIds} from "@/libs/constants";

export enum Earnings {
    LessThan12570 = "Less than £12,570",
    Between12571And50270 = "£12,571 to £50,270",
    MoreThan50271 = "More than £50,271",
}

export enum EmploymentStatus {
    EMPLOYED = "Employed",
    SELF_EMPLOYED = "Self employed",
    UNEMPLOYED = "Unemployed",
    RETIRED = "Retired",
}

const Income = () => {
    const {userData, firstEvents, setStepValid} = useSystemValues();

    const is_unemployed =
        userData.employment_status === EmploymentStatus.UNEMPLOYED;
    const should_proceed =
        (userData.employment_status && userData.earnings?.length > 0) ||
        is_unemployed;
    useEffect(() => {
        setStepValid(prev => ({...prev, [STEP.EARNINGS]: should_proceed}))
        //eslint-disable-next-line
    }, [should_proceed]);

    return (
        <div className="grid gap-[40px] mt-6 mb-5 sm:grid-cols-2">
            <div className={`form-group sm:col-span-2 `} id={SectionIds.EMPLOYMENT_STATUS}>
                <label
                    htmlFor="employer"
                    className={`block mb-2 text-lg font-bold text-gray-900 dark:text-white ${
                        firstEvents.employment_status
                            ? ""
                            : userData.employment_status
                                ? "text-green-700 dark:text-green-700"
                                : "error"
                    }`}
                >
                    What was your employment status?
                </label>

                <div className="flex flex-col w-full gap-3 text-gray-500 dark:text-gray-400">
                    <EmploymentRadioInput
                        value={EmploymentStatus.EMPLOYED}
                        status={userData.employment_status}
                        id="employment-status-1"
                        firstEvent={firstEvents.employment_status}
                    />
                    <EmploymentRadioInput
                        value={EmploymentStatus.SELF_EMPLOYED}
                        status={userData.employment_status}
                        id="employment-status-2"
                        firstEvent={firstEvents.employment_status}
                    />
                    <EmploymentRadioInput
                        value={EmploymentStatus.UNEMPLOYED}
                        status={userData.employment_status}
                        id="employment-status-3"
                        firstEvent={firstEvents.employment_status}
                    />
                    <EmploymentRadioInput
                        value={EmploymentStatus.RETIRED}
                        status={userData.employment_status}
                        id="employment-status-4"
                        firstEvent={firstEvents.employment_status}
                    />
                </div>
                {!firstEvents.employment_status && !userData.employment_status && (
                    <InputHelper text={"Please select your employment status"} error/>
                )}
            </div>
            <EarningsSection/>
        </div>
    );
};

const EarningsSection = () => {
    const {userData, firstEvents, step, scrollToTop} = useSystemValues();
    const earningsInputRef = useRef<HTMLDivElement>(null);
    const show =
        userData.employment_status &&
        userData.employment_status !== EmploymentStatus.UNEMPLOYED;

    const scroll = () => {
        if (earningsInputRef.current) {
            const top = earningsInputRef.current.getBoundingClientRect().top;
            scrollToTop(top)
        }
    };
    useEffect(() => {
        if (userData.earnings?.length) {
            toast.dismiss(ToastError.Income);
        }
    }, [userData.earnings]);
    useEffect(() => {
        if (userData.employment_status === EmploymentStatus.UNEMPLOYED) return;
        if (step === STEP.EARNINGS && !userData.earnings) {
            setTimeout(scroll, 550);
            toast.dismiss(ToastError.EmploymentStatus)
        }
    }, [step, userData.employment_status, userData.earnings]);

    return (
        <div
            className={`form-group sm:col-span-2 ${show ? "block" : "hidden"}`}
            ref={earningsInputRef}
            id={SectionIds.EARNINGS}
        >
            <label
                htmlFor="employer"
                className={`block mb-2 text-lg font-bold text-gray-900 dark:text-white ${
                    firstEvents.earnings
                        ? ""
                        : userData.earnings
                            ? "text-green-700 dark:text-green-700"
                            : "error"
                }`}
            >
                How much did you earn?
            </label>

            <div className="flex flex-col w-full gap-3 text-gray-500 dark:text-gray-400">
                <EarningsRadioInput
                    value={Earnings.LessThan12570}
                    earnings={userData.earnings}
                    id="bordered-radio-1"
                    firstEvent={firstEvents.earnings}
                />
                <EarningsRadioInput
                    value={Earnings.Between12571And50270}
                    earnings={userData.earnings}
                    id="bordered-radio-2"
                    firstEvent={firstEvents.earnings}
                />
                <EarningsRadioInput
                    value={Earnings.MoreThan50271}
                    earnings={userData.earnings}
                    id="bordered-radio-3"
                    firstEvent={firstEvents.earnings}
                />
            </div>
            {!(firstEvents.earnings || !!userData.earnings) && (
                <InputHelper text={"Please select your annual income"} error/>
            )}
        </div>
    );
};

const EarningsRadioInput: React.FC<{
    value: Earnings;
    earnings: Earnings;
    id: string;
    firstEvent: boolean;
}> = ({earnings, value, id, firstEvent}) => {
    const {handleFormChange, nextButtonRef} = useSystemValues();

    return (
        <label
            htmlFor={id}
            className={`radio-wrapper icon-input cursor-pointer flex items-center p-5 pr-10 border border-gray-200 rounded-lg dark:border-gray-700 ${
                firstEvent || (earnings && earnings !== value)
                    ? ""
                    : earnings === value
                        ? "success"
                        : "error"
            }`}
        >
            <span className="form-icon"></span>
            <input
                id={id}
                type="radio"
                name="earnings"
                className={`w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600 ${earnings === value ? '' : 'radio-hover'}`}
                checked={earnings === value}
                onChange={(e) => {
                    if (!e.target.checked) return;
                    handleFormChange("earnings", value);
                    setTimeout(() => nextButtonRef.current!.click(), 100);
                }}
            />
            <span className="ml-4 w-full text-lg font-medium">{value}</span>
        </label>
    );
};

const EmploymentRadioInput: React.FC<{
    value: string;
    status: EmploymentStatus;
    id: string;
    firstEvent: boolean;
}> = ({status, value, id, firstEvent}) => {
    const {handleFormChange, nextButtonRef} = useSystemValues();

    return (
        <label
            htmlFor={id}
            className={`radio-wrapper icon-input cursor-pointer flex items-center p-5 pr-10 border border-gray-200 rounded-lg dark:border-gray-700 ${
                firstEvent || (status && status !== value)
                    ? ""
                    : status === value
                        ? "success"
                        : "error"
            }`}
        >
            <span className="form-icon"></span>
            <input
                id={id}
                type="radio"
                name="employment_status"
                className={`w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600 ${status === value ? '' : 'radio-hover'}`}
                checked={status === value}
                onChange={(e) => {
                    if (!e.target.checked) return;
                    handleFormChange("employment_status", value);
                    if (value === EmploymentStatus.UNEMPLOYED) {
                        setTimeout(() => nextButtonRef.current!.click(), 100);
                    }
                }}
            />
            <span className="ml-4 w-full text-lg font-medium">{value}</span>
        </label>
    );
};
export default Income;
