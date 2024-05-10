import { useEffect } from "react";
import { Brands, STEP } from "@qtc-repo/common/constants";

import { toast } from "sonner";
import ClaimStep from "../../../../apps/qtc-new/components/ClaimStep";
import { useSystemValues } from "../../../../apps/qtc-new/contexts/ValueContext";
import ProgressBar from "../../../../apps/qtc-new/components/ProgressBar";
import Spinner from "../../../../apps/qtc-new/components/Spinner";
import dynamic from "next/dynamic";

const Contact = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Contact"),
  {
    loading: () => <Spinner />,
  }
);
const Address = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Address"),
  {
    loading: () => <Spinner />,
  }
);
const Income = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Income"),
  {
    loading: () => <Spinner />,
  }
);
const Name = dynamic(
  () => import("../../../../apps/qtc-new/components/BasicInfo/Name"),
  {
    loading: () => <Spinner />,
  }
);
const DOB = dynamic(
  () =>
    import("../../../../apps/qtc-new/components/BasicInfo").then(
      (mod) => mod.DOB
    ),
  {
    loading: () => <Spinner />,
  }
);
const Email = dynamic(
  () =>
    import("../../../../apps/qtc-new/components/Contact").then(
      (mod) => mod.Email
    ),
  {
    loading: () => <Spinner />,
  }
);
const Phone = dynamic(
  () =>
    import("../../../../apps/qtc-new/components/Contact").then(
      (mod) => mod.Phone
    ),
  {
    loading: () => <Spinner />,
  }
);

const Signature = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Signature"),
  {
    loading: () => <Spinner />,
  }
);

const Insurance = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Insurance"),
  {
    loading: () => <Spinner />,
  }
);

const Lenders = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Lenders"),
  {
    loading: () => <Spinner />,
  }
);
const Refunds = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Refunds"),
  {
    loading: () => <Spinner />,
  }
);
const Summary = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/Summary"),
  {
    loading: () => <Spinner />,
  }
);
const AllDone = dynamic(
  () => import("../../../../apps/qtc-new/components/steps/AllDone"),
  {
    loading: () => <Spinner />,
  }
);

export const calculateOurFee = (value: number) => {
  let feePercentage = 48;
  return +((value / 100) * feePercentage).toFixed(2);
};

function PageShellForm() {
  const { step, setStep, scrollToTop, currentStepHeight, brand } =
    useSystemValues();
  console.log(
    "step, setStep, scrollToTop, currentStepHeight, brand",
    step,
    setStep,
    scrollToTop,
    currentStepHeight,
    brand
  );
  useEffect(() => {
    // always scroll to top on step change
    scrollToTop();
    // dismiss all toasts on step change
    toast.dismiss();
    // eslint-disable-next-line
  }, [step]);

  return (
    <div className="w-full relative">
      <ProgressBar
        step={step}
        goToPrevStep={() =>
          setStep((step) => {
            if (step === STEP.INSURANCE && brand === Brands.ACG)
              return STEP.CONTACT;
            if (brand === Brands.QTC && step === STEP.NAME) return STEP.REFUNDS;
            return step - 1;
          })
        }
      />

      <div
        style={{
          height: currentStepHeight,
        }}
        className="w-full relative flex overflow-hidden"
      >
        {brand === Brands.ACG ? (
          <ClaimStep step={STEP.CONTACT}>
            <Contact />
          </ClaimStep>
        ) : (
          <>
            <ClaimStep step={STEP.NAME}>
              <Name />
            </ClaimStep>
            <ClaimStep step={STEP.DOB}>
              <DOB />
            </ClaimStep>
            <ClaimStep step={STEP.EMAIL}>
              <Email />
            </ClaimStep>
            <ClaimStep step={STEP.PHONE}>
              <Phone />
            </ClaimStep>
          </>
        )}
        {brand === Brands.QTC && (
          <ClaimStep step={STEP.ADDRESS}>
            <Address />
          </ClaimStep>
        )}
        <ClaimStep step={STEP.EARNINGS}>
          <Income />
        </ClaimStep>
        <ClaimStep step={STEP.SIGNATURE}>
          <Signature />
        </ClaimStep>
        <ClaimStep step={STEP.INSURANCE}>
          <Insurance />
        </ClaimStep>
        <ClaimStep step={STEP.REFUNDS}>
          <Refunds />
        </ClaimStep>
        <ClaimStep step={STEP.LENDERS}>
          <Lenders />
        </ClaimStep>
        <ClaimStep step={STEP.SUMMARY}>
          <Summary />
        </ClaimStep>

        <ClaimStep step={STEP.ALL_DONE}>
          <AllDone />
        </ClaimStep>
      </div>
    </div>
  );
}

export default PageShellForm;
