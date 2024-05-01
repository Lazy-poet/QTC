import { STEP } from "@qtc-repo/common/constants";
import CustomAlertBanner from "./CustomAlert";
import { useSystemValues } from "@/contexts/ValueContext";

const StepAlert = () => {
  const { step } = useSystemValues()
  return (
    <>
      {step === STEP.REFUNDS && (
        <CustomAlertBanner body="This is the last question" color="blue" />
      )}
    </>
  );
};

export default StepAlert;
