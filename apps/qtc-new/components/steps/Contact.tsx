import { useEffect } from "react";
import { useSystemValues } from "@/contexts/ValueContext";
import {
  Brands,
  STEP,
  ToastError,
  SectionIds,
} from "@qtc-repo/common/constants";
import { toast } from "sonner";
import BasicInfo from "@/components/BasicInfo/BasicInfo";
import Address from "./Address";
import { Email, Phone } from "@/components/Contact";
import Checkbox from "@qtc-repo/ui/components/Checkbox/Checkbox";

const Details = ({ offscreen }: { offscreen?: boolean }) => {
  const {
    firstEvents,
    titleRef,
    step,
    detailsChecked: checked,
    setDetailsChecked: setChecked,
    openPdf,
    setStepValid,
    brand,
    stepValid,
  } = useSystemValues();

  useEffect(() => {
    if (!titleRef.current) return;
    if (step === STEP.CONTACT) {
      setTimeout(() => titleRef.current?.classList.add("flash"), 0);
    } else {
      titleRef.current?.classList.remove("flash");
    }
  }, [titleRef, step]);

  const valid = stepValid[STEP.PHONE] && stepValid[STEP.EMAIL];

  useEffect(() => {
    setStepValid((prev) => ({ ...prev, [STEP.CONTACT]: valid }));
    //eslint-disable-next-line
  }, [valid]);

  return (
    <>
      <div className="grid gap-5 mb-5 sm:grid-cols-2">
        {brand === Brands.QTC && <BasicInfo />}
        <Phone offscreen={offscreen} />
        <Email offscreen={offscreen} />

        {brand === Brands.ACG && (
          <div className="sm:col-span-2" id={SectionIds.ADDRESS}>
            <Address />
          </div>
        )}

        <div id={SectionIds.CONTACT_CONFIRM} className="sm:col-span-2">
          <Checkbox
            id="radio-confirm-1"
            error={!firstEvents.details && !checked}
            checked={checked}
            onChange={(checked) => {
              setChecked(checked);
              localStorage.setItem("details_checked", JSON.stringify(checked));
              if (checked) {
                toast.dismiss(ToastError.DETAILS_CONFIRMATION);
              }
            }}
            label={
              <>
                I confirm that I have read the{" "}
                <a
                  href="#"
                  className="text-blue-600 dark:text-blue-500 underline"
                  onClick={(e) => {
                    e.preventDefault();
                    openPdf("privacy-policy.pdf");
                  }}
                >
                  Privacy Policy
                </a>{" "}
                of Quick Tax Claims Limited and authorise the company to process
                my personal data as set out therein.
              </>
            }
          />
        </div>
      </div>
      <div className="max-h-0 absolute overflow-hidden">
        <Address offscreen />
      </div>
    </>
  );
};

export default Details;
