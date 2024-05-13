import { useSystemValues } from "@/contexts/ValueContext";
import { useEffect } from "react";
import Utils from "@qtc-repo/common/utils";
import {
  Brands,
  SectionIds,
  STEP,
  ToastError,
  UserData,
} from "@qtc-repo/common/constants";
import { toast } from "sonner";
import DropdownMenu from "@qtc-repo/ui/components/Dropdown/Dropdown";
import Checkbox from "@qtc-repo/ui/components/Checkbox/Checkbox";
import UserDetailsTable from "@qtc-repo/ui/components/Tables/UserDetailsTable";
import ClaimTable from "@qtc-repo/ui/components/Tables/ClaimTable";

const USER_DETAILS = (details: UserData, brand: Brands) => {
  const {
    firstName,
    lastName,
    address,
    postCode,
    day,
    month,
    year,
    insurance,
    phone,
    email,
  } = details;
  const initial_obj = {
    "Full name": {
      value: `${firstName} ${lastName}`,
      step: brand === Brands.QTC ? STEP.NAME : STEP.INIT,
    },
    "Date of birth": {
      step: brand === Brands.QTC ? STEP.DOB : STEP.INIT,
      value: `${day}/${month}/${year}`,
    },
    "NI number": { step: STEP.INSURANCE, value: insurance },

    Phone: {
      value: phone,
      step: brand === Brands.QTC ? STEP.PHONE : STEP.CONTACT,
    },
    Email: {
      value: email,
      step: brand === Brands.QTC ? STEP.EMAIL : STEP.CONTACT,
    },
    Address: {
      value: `${address.split(", ")[0]}, ${postCode}`,
      step: brand === Brands.QTC ? STEP.ADDRESS : STEP.CONTACT,
    },
  };

  return Object.entries(initial_obj).map((entry) => ({
    key: entry[0],
    value: entry[1].value,
    step: entry[1].step,
  }));
};

const Summary = () => {
  const {
    lendersData,
    setEditingSummary,
    step,
    setStep,
    openPdf,
    brand,
    userData,
    refunds,
    firstEvents,
    summaryConfirmed,
    setSummaryConfirmed,
    tableMenuPosition,
    setLendersData,
    setRefunds,
  } = useSystemValues();

  const saveToLocalStorage = (data: boolean) => {
    localStorage.setItem("summary_confirmed", JSON.stringify(data));
  };

  useEffect(() => {
    if (summaryConfirmed) {
      toast.dismiss(ToastError.SUMMARY_TERMS);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summaryConfirmed]);
  useEffect(() => {
    if (lendersData.firstEvent) return;
    if (step === STEP.SUMMARY && !lendersData.selectedLenders.length) {
      setStep(STEP.LENDERS);
      setEditingSummary(true);
    }
    //eslint-disable-next-line
  }, [lendersData]);

  return (
    <div className="grid gap-5">
      <UserDetailsTable
        rows={USER_DETAILS(userData, brand!)}
        onEdit={(field) => {
          setEditingSummary(true);
          setStep(field.step);
        }}
      />
      {Utils.isObjectFilled(refunds) && (
        <>
          <ClaimTable
            rows={Object.keys(refunds).reduce(
              (result, key) => {
                for (const { amount, year, tax_deduction, id } of refunds[
                  key
                ]) {
                  result.push({
                    Lender: key,
                    Payout: amount,
                    Year: year,
                    Tax: tax_deduction,
                    id,
                  });
                }
                return result;
              },
              [] as ({ id: string } & Record<string, any>)[]
            )}
            columns={["Lender", "Year", "Payout", "Tax"]}
          />
          <DropdownMenu
            onEdit={() => {
              setEditingSummary(true);
              setStep(STEP?.REFUNDS);
            }}
            onDelete={() => {
              const [lender, year] = tableMenuPosition.id.split("-");
              refunds[lender] = refunds[lender].filter(
                ({ year: payout_year }) =>
                  payout_year?.toString() !== year?.toString()
              );
              if (refunds[lender].length === 0) {
                setLendersData({
                  ...lendersData,
                  selectedLenders: lendersData.selectedLenders.filter(
                    (l) => l !== lender
                  ),
                });
              }

              setRefunds({ ...refunds });
            }}
          />
        </>
      )}
      <div
        className="flex flex-col gap-3 items-start mt-1 text-sm"
        id={SectionIds.SUMMARY_CONFIRM}
      >
        <Checkbox
          id="consent-radio-1"
          error={!firstEvents.summary && !summaryConfirmed}
          checked={summaryConfirmed}
          onChange={(checked) => {
            setSummaryConfirmed(checked);
            saveToLocalStorage(checked);
          }}
          label={
            <>
              I confirm that the information voluntarily provided by me to Quick
              Tax Claims Limited (the “Company”) through this form is true,
              accurate and correct to the best of my knowledge and belief. By
              submitting this information to the Company, I acknowledge and
              agree with the company’s{" "}
              <a
                href="#"
                className="text-blue-600 dark:text-blue-500 underline"
                onClick={(e) => {
                  e.preventDefault();
                  openPdf("Terms of Engagement.pdf");
                }}
              >
                Terms of Engagement
              </a>{" "}
              and authorise the Company to process my personal data in line with
              the Company’s{" "}
              <a
                href="#"
                className="text-blue-600 dark:text-blue-500 underline"
                onClick={(e) => {
                  e.preventDefault();
                  openPdf("privacy-policy.pdf");
                }}
              >
                Privacy Policy
              </a>
              . I further authorise the Company to process my personal data for
              the purpose of submitting a claim for an overpayment of tax on my
              behalf from HMRC, I agree to appoint the Company or its
              representatives as my nominee in relation to the relevant claim,
              and I acknowledge and agree that in consideration for its services
              the Company may charge me a commission of 48% of any rebate
              received on my behalf from HMRC.
            </>
          }
        />
      </div>
    </div>
  );
};
export default Summary;
