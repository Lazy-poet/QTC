import { EmploymentStatus, Earnings } from "@qtc-repo/common/constants";
import { useSystemValues } from "@/contexts/ValueContext";
import InputHelper from "@qtc-repo/ui/components/Form/InputHelper";
import { useEffect, useRef } from "react";
import { STEP, ToastError, SectionIds } from "@qtc-repo/common/constants";
import { toast } from "sonner";
import Radio from "@qtc-repo/ui/components/Radio/Radio";
import RadioGroup from "@qtc-repo/ui/components/Radio/RadioGroup";

const Income = () => {
  const { userData, firstEvents, setStepValid } = useSystemValues();

  const is_unemployed =
    userData.employment_status === EmploymentStatus.UNEMPLOYED;
  const should_proceed =
    (userData.employment_status && userData.earnings?.length > 0) ||
    is_unemployed;
  useEffect(() => {
    setStepValid((prev) => ({ ...prev, [STEP.EARNINGS]: should_proceed }));
    //eslint-disable-next-line
  }, [should_proceed]);

  return (
    <div className="grid gap-[40px] sm:grid-cols-2">
      <RadioGroup
        id={SectionIds.EMPLOYMENT_STATUS}
        success={!!userData.employment_status}
        error={!firstEvents.employment_status && !userData.employment_status}
        label="What was your employment status?"
        helper={
          !(firstEvents.employment_status || !!userData.employment_status) ? (
            <InputHelper text={"Please select your employment status"} error />
          ) : null
        }
      >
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
      </RadioGroup>
      <EarningsSection />
    </div>
  );
};

const EarningsSection = () => {
  const { userData, firstEvents, step, scrollToTop } = useSystemValues();
  const earningsInputRef = useRef<HTMLDivElement>(null);
  const show =
    userData.employment_status &&
    userData.employment_status !== EmploymentStatus.UNEMPLOYED;

  const scroll = () => {
    if (earningsInputRef.current) {
      const top = earningsInputRef.current.getBoundingClientRect().top;
      scrollToTop(top);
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
      toast.dismiss(ToastError.EmploymentStatus);
    }
  }, [step, userData.employment_status, userData.earnings]);

  return (
    <div className={`sm:col-span-2 ${show ? "block" : "hidden"}`}>
      <RadioGroup
        ref={earningsInputRef}
        id={SectionIds.EARNINGS}
        success={!!userData.earnings}
        error={!firstEvents.earnings && !userData.earnings}
        label="How much did you earn?"
        helper={
          !(firstEvents.earnings || !!userData.earnings) ? (
            <InputHelper text={"Please select your annual income"} error />
          ) : null
        }
      >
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
      </RadioGroup>
    </div>
  );
};

const EarningsRadioInput: React.FC<{
  value: Earnings;
  earnings: Earnings;
  id: string;
  firstEvent: boolean;
}> = ({ earnings, value, id, firstEvent }) => {
  const { handleFormChange, nextButtonRef } = useSystemValues();

  return (
    <Radio
      checked={earnings === value}
      error={!firstEvent && !earnings}
      id={id}
      label={value}
      name="earnings"
      onChange={() => {
        handleFormChange("earnings", value);
        setTimeout(() => nextButtonRef.current!.click(), 100);
      }}
    />
  );
};

const EmploymentRadioInput: React.FC<{
  value: string;
  status: EmploymentStatus;
  id: string;
  firstEvent: boolean;
}> = ({ status, value, id, firstEvent }) => {
  const { handleFormChange, nextButtonRef } = useSystemValues();

  return (
    <Radio
      checked={status === value}
      error={!firstEvent && !status}
      id={id}
      label={value}
      name="employment_status"
      onChange={() => {
        handleFormChange("employment_status", value);
        if (value === EmploymentStatus.UNEMPLOYED) {
          setTimeout(() => nextButtonRef.current!.click(), 100);
        }
      }}
    />
  );
};
export default Income;
