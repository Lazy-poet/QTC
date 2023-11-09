import { useSystemValues } from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import { useEffect, useRef } from "react";
import { STEP } from "@/libs/constants";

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

const Income = (props: any) => {
  const { userData, firstEvents, handleFormChange } = useSystemValues();

  return (
    <div className="grid gap-[40px] mt-6 mb-5 sm:grid-cols-2">
      <div className={`form-group sm:col-span-2 `}>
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
            handleFormChange={handleFormChange}
            status={userData.employment_status}
            id="employment-status-1"
            firstEvent={firstEvents.employment_status}
          />
          <EmploymentRadioInput
            value={EmploymentStatus.SELF_EMPLOYED}
            handleFormChange={handleFormChange}
            status={userData.employment_status}
            id="employment-status-2"
            firstEvent={firstEvents.employment_status}
          />
          <EmploymentRadioInput
            value={EmploymentStatus.UNEMPLOYED}
            handleFormChange={handleFormChange}
            status={userData.employment_status}
            id="employment-status-3"
            firstEvent={firstEvents.employment_status}
          />
          <EmploymentRadioInput
            value={EmploymentStatus.RETIRED}
            handleFormChange={handleFormChange}
            status={userData.employment_status}
            id="employment-status-4"
            firstEvent={firstEvents.employment_status}
          />
        </div>
        <InputHelper
          text={"Please select your employment status"}
          error={!firstEvents.employment_status && !userData.employment_status}
        />
      </div>
      <EarningsSection />
    </div>
  );
};

const EarningsSection = () => {
  const { userData, firstEvents, handleFormChange, step } = useSystemValues();
  const earningsInputRef = useRef<HTMLDivElement>(null);
  const show =
    userData.employment_status &&
    userData.employment_status !== EmploymentStatus.UNEMPLOYED;

  const scroll = () => {
    if (earningsInputRef.current) {
      earningsInputRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  useEffect(() => {
    if (userData.employment_status === EmploymentStatus.UNEMPLOYED) return;
    if (step === STEP.EARNINGS) {
      setTimeout(scroll, 550);
    }
  }, [userData.employment_status]);

  return (
    <div
      className={`form-group sm:col-span-2 ${show ? "block" : "hidden"}`}
      ref={earningsInputRef}
    >
      <label
        htmlFor="employer"
        className={`block mb-2 text-lg font-bold text-gray-900 dark:text-white ${
          firstEvents.earnings
            ? ""
            : userData.earnings
            ? userData.earnings === Earnings.MoreThan50271
              ? "text-red-600 dark:text-red-600"
              : "text-green-700 dark:text-green-700"
            : "error"
        }`}
      >
        How much did you earn?
      </label>

      <div className="flex flex-col w-full gap-3 text-gray-500 dark:text-gray-400">
        <EarningsRadioInput
          value={Earnings.LessThan12570}
          handleFormChange={handleFormChange}
          earnings={userData.earnings}
          id="bordered-radio-1"
          firstEvent={firstEvents.earnings}
        />
        <EarningsRadioInput
          value={Earnings.Between12571And50270}
          handleFormChange={handleFormChange}
          earnings={userData.earnings}
          id="bordered-radio-2"
          firstEvent={firstEvents.earnings}
        />
        <EarningsRadioInput
          value={Earnings.MoreThan50271}
          handleFormChange={handleFormChange}
          earnings={userData.earnings}
          id="bordered-radio-3"
          firstEvent={firstEvents.earnings}
        />
      </div>
      <InputHelper
        text={
          userData.earnings === Earnings.MoreThan50271
            ? "Sorry! You're not eligible for our service"
            : "Please select your annual income"
        }
        error={
          firstEvents.earnings ||
          (!!userData.earnings && userData.earnings !== Earnings.MoreThan50271)
            ? false
            : true
        }
      />
    </div>
  );
};

const EarningsRadioInput: React.FC<{
  handleFormChange: (e: string, val: string) => void;
  value: Earnings;
  earnings: Earnings;
  id: string;
  firstEvent: boolean;
}> = ({ handleFormChange, earnings, value, id, firstEvent }) => {
  return (
    <label
      htmlFor={id}
      className={`radio-wrapper icon-input cursor-pointer flex items-center p-5 pr-10 border-2 border-gray-200 rounded-lg dark:border-gray-700 ${
        firstEvent || (earnings && earnings !== value)
          ? ""
          : earnings === value
          ? earnings === Earnings.MoreThan50271
            ? "error"
            : "success"
          : "error"
      }`}
    >
      <span className="form-icon"></span>
      <input
        id={id}
        type="radio"
        name="earnings"
        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600"
        checked={earnings === value}
        onChange={(e) => {
          if (!e.target.checked) return;
          handleFormChange("earnings", value);
        }}
      />
      <span className="ml-4 w-full sm:text-lg font-medium">{value}</span>
    </label>
  );
};

const EmploymentRadioInput: React.FC<{
  handleFormChange: (e: string, val: string) => void;
  value: string;
  status: EmploymentStatus;
  id: string;
  firstEvent: boolean;
}> = ({ handleFormChange, status, value, id, firstEvent }) => {
  return (
    <label
      htmlFor={id}
      className={`radio-wrapper icon-input cursor-pointer flex items-center p-5 pr-10 border-2 border-gray-200 rounded-lg dark:border-gray-700 ${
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
        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600"
        checked={status === value}
        onChange={(e) => {
          if (!e.target.checked) return;
          handleFormChange("employment_status", value);
        }}
      />
      <span className="ml-4 w-full sm:text-lg font-medium">{value}</span>
    </label>
  );
};
export default Income;
