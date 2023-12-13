import {useState, ChangeEvent, useEffect} from "react";
import CustomCurrencyField from "../CustomCurrencyField";
import { FormControl, MenuItem, Select } from "@mui/material";
import { useSystemValues } from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import TaxDeductionModal from "../TaxDeductionModal";
import {STEP} from "@/libs/constants";

export enum TAX_YEARS {
  APR062018_APR052019 = "6 April 2018 and 5 April 2019",
  APR062019_APR052020 = "6 April 2019 and 5 April 2020",
  APR062020_APR052021 = "6 April 2020 and 5 April 2021",
  APR062021_APR052022 = "6 April 2021 and 5 April 2022",
}
const calculateTaxDeduction = (value: string) => {
  value = value.replace(/,/g, "");
  const claim = Number(value) * 0.0952;
  return claim.toFixed(2);
};

const Refunds = () => {
  const { lendersData, setLendersData, refunds, setRefunds, step, setStep } = useSystemValues();
  const [showModal, setShowModal] = useState(false);

  const handleChange = (
    field: "year" | "amount" | "tax_deduction",
    lender: string,
    value: string
  ) => {
    setRefunds((prev) => ({
      ...prev,
      [lender]: {
        ...prev[lender],
        [field]: value,
        firstEvent: {
          ...prev[lender].firstEvent,
          [field]: false,
        },
      },
    }));
  };
useEffect(() => {
      if (step === STEP.REFUNDS && lendersData.selectedLenders.length === 0) {
        setStep(STEP.LENDERS)
      }
    }, [lendersData])

  const removeLender = (lender: string) => {
    delete refunds[lender];
    setLendersData({...lendersData, selectedLenders: lendersData.selectedLenders.filter(l => l !== lender)})
    setRefunds({...refunds})
  }
  return (
    <div className="grid gap-10 mt-6 mb-5">
      {lendersData.selectedLenders.map((lender) => (
        <div key={lender}>
          <div
            className={`mb-5 ${
              refunds[lender]?.firstEvent?.year
                ? ""
                : refunds[lender]?.year
                ? "success"
                : "error"
            }`}
          >
            <label
                htmlFor="address"
                className="mb-2 text-lg font-bold text-gray-900 dark:text-white flex justify-between items-center"
            >
              <span>
              Select Year{" "}
              <span
                  className=" bg-blue-100 text-blue-800 text-base font-medium  px-2.5 py-0.5 me-2 rounded-full dark:bg-blue-900 dark:text-blue-300">
                {lender}
              </span>
                </span>

              <svg onClick={() => removeLender(lender)} className="w-5 h-5 text-gray-800 dark:text-white cursor-pointer" aria-hidden="true"
                   xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 20">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M1 5h16M7 8v8m4-8v8M7 1h4a1 1 0 0 1 1 1v3H6V2a1 1 0 0 1 1-1ZM3 5h12v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5Z"/>
              </svg>
            </label>
            <FormControl className="w-full mui-select">
              <Select
                  id="address"
                  name="address"
                  className="p-1 bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                value={refunds[lender]?.year || ""}
                onChange={(e) => handleChange("year", lender, e.target.value)}
                displayEmpty
                // IconComponent={ExpandMoreIcon}
              >
                <MenuItem value="" disabled selected>
                  Select Year
                </MenuItem>
                <MenuItem value="2019">2019</MenuItem>
                <MenuItem value="2020">2020</MenuItem>
                <MenuItem value="2021">2021</MenuItem>
                <MenuItem value="2022">2022</MenuItem>
              </Select>
              <span className="form-icon"></span>
            </FormControl>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 flex-col sm:flex-row w-full">
            <CustomCurrencyField
              id={`${lender}-amount`}
              value={refunds[lender]?.amount + "" || ""}
              label="Total Amount Received"
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                handleChange("amount", lender, e.target.value);
                if (Number(e.target.value.replace(",", "")) > 0) {
                  handleChange(
                    "tax_deduction",
                    lender,
                    calculateTaxDeduction(e.target.value)
                  );
                } else {
                  handleChange("tax_deduction", lender, "");
                  setRefunds((prev) => ({
                    ...prev,
                    [lender]: {
                      ...prev[lender],
                      firstEvent: {
                        ...prev[lender].firstEvent,
                        tax_deduction: true,
                      },
                    },
                  }));
                }
              }}
              errorClass={
                refunds[lender]?.firstEvent?.amount
                  ? ""
                  : !!refunds[lender]?.amount &&
                    Number(refunds[lender].amount.replace(/,/g, "")) > 0
                  ? "success"
                  : "error"
              }
              helperClass={
                refunds[lender]?.firstEvent?.amount
                  ? ""
                  : !!refunds[lender]?.amount &&
                    Number(refunds[lender].amount.replace(/,/g, "")) > 0
                  ? "success"
                  : "error"
              }
              helperText={
                !refunds[lender]?.firstEvent?.amount && !refunds[lender]?.amount
                  ? "Please enter the total PPI refund amount."
                  : ""
              }
            />
            <div className="sm:col-span-2">
              <CustomCurrencyField
                id={`${lender}-tax`}
                value={refunds[lender]?.tax_deduction + "" || ""}
                label="Tax Deduction"
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  handleChange("tax_deduction", lender, e.target.value)
                }
                errorClass={
                  refunds[lender]?.firstEvent?.tax_deduction
                    ? ""
                    : !!refunds[lender]?.tax_deduction &&
                      Number(refunds[lender].tax_deduction.replace(/,/g, "")) >
                        0
                    ? "success"
                    : "error"
                }
                helperClass={
                  refunds[lender]?.firstEvent?.tax_deduction
                    ? ""
                    : !!refunds[lender]?.tax_deduction &&
                      Number(refunds[lender].tax_deduction.replace(/,/g, "")) >
                        0
                    ? "success"
                    : "error"
                }
                // helperText={
                // !refunds[lender]?.firstEvent?.tax_deduction &&
                // !refunds[lender]?.tax_deduction
                //     ? "Please enter the tax deduction amount."
                //     : ""
                // }
                noHelper
              />
              {!(
                refunds[lender]?.firstEvent?.tax_deduction ||
                refunds[lender]?.tax_deduction
              ) && (
                <InputHelper
                  error={
                    !refunds[lender]?.firstEvent?.tax_deduction &&
                    !refunds[lender]?.tax_deduction
                  }
                >
                  <span>
                    Please enter the tax deduction amount.{" "}
                    <svg
                      className="w-4 h-4 ms-2 text-gray-400 hover:text-gray-500 inline -mt-1 cursor-pointer text-inherit"
                      aria-hidden="true"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                      onClick={() => setShowModal(true)}
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </span>
                </InputHelper>
              )}
              <InputHelper
                noIcon={
                  (
                      !refunds[lender]?.firstEvent?.tax_deduction &&
                      !refunds[lender]?.tax_deduction
                  )
                }
              >
                {(refunds[lender]?.firstEvent?.tax_deduction ||
                  refunds[lender]?.tax_deduction) && (
                  <span className=" whitespace-pre-line ">
                    We&apos;ve estimated your tax deduction based on an average.
                    If this figure is inaccurate, please click to update and
                    enter the correct amount{" "}
                    <div className="inline-flex items-center">
                      <span> manually. </span>
                      <svg
                        className="w-4 h-4 ms-2 text-gray-400 hover:text-gray-500   cursor-pointer"
                        aria-hidden="true"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                        onClick={() => setShowModal(true)}
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </div>
                  </span>
                )}
              </InputHelper>
            </div>
          </div>
        </div>
      ))}
      <TaxDeductionModal show={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default Refunds;
