import {ChangeEvent, useEffect, useState} from "react";
import CustomCurrencyField from "../CustomCurrencyField";
import {FormControl, MenuItem, Select} from "@mui/material";
import {useSystemValues} from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import TaxDeductionModal from "../TaxDeductionModal";
import {SectionIds, STEP} from "@/libs/constants";
import {toast} from "sonner";

export enum TAX_YEARS {
    APR062018_APR052019 = "6 April 2018 and 5 April 2019",
    APR062019_APR052020 = "6 April 2019 and 5 April 2020",
    APR062020_APR052021 = "6 April 2020 and 5 April 2021",
    APR062021_APR052022 = "6 April 2021 and 5 April 2022",
}

export const calculateTaxDeduction = (value: string) => {
    value = value.replace(/,/g, "");
    const claim = Number(value) * 0.0952;
    return claim.toFixed(2);
};

const Refunds = () => {
    const {setStepValid, lendersData, setLendersData, refunds, setRefunds, step, setStep} = useSystemValues();
    const [showModal, setShowModal] = useState(false);

    const can_proceed = lendersData.selectedLenders.length > 0 && lendersData.selectedLenders.every((lender) => {
        return (
            refunds[lender]?.amount &&
            Number(refunds[lender].amount.replace(/,/g, "")) > 0 &&
            Number(refunds[lender].tax_deduction.replace(/,/g, "")) > 0 &&
            refunds[lender]?.year
        );
    });

    useEffect(() => {
        setStepValid(prevState => ({...prevState, [STEP.REFUNDS]: can_proceed, [STEP.SUMMARY]: can_proceed}))
        //eslint-disable-next-line
    }, [can_proceed]);

    useEffect(() => {
        if (step === STEP.REFUNDS && lendersData.selectedLenders.length === 0) {
            setStep(STEP.LENDERS)
        }
        //eslint-disable-next-line
    }, [lendersData])

    useEffect(() => {
        for (const lender of lendersData.selectedLenders) {
            if (+refunds[lender]?.tax_deduction.replace(/,/g, "") > 0) {
                toast.dismiss(`${lender}-refund-tax-toast`)
            }
            if (+refunds[lender]?.amount.replace(/,/g, "") > 0) {
                toast.dismiss(`${lender}-refund-amount-toast`)
            }
            if (refunds[lender]?.year) {
                toast.dismiss(`${lender}-refund-year-toast`)
            }
        }
        //eslint-disable-next-line
    }, [refunds]);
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
                    ...prev[lender]?.firstEvent,
                    [field]: false,
                },
            },
        }));
    };


    const removeLender = (lender: string) => {
        delete refunds[lender];
        toast.dismiss(`${lender}-refund-tax-toast`)
        toast.dismiss(`${lender}-refund-amount-toast`)
        toast.dismiss(`${lender}-refund-year-toast`)

        setLendersData({...lendersData, selectedLenders: lendersData.selectedLenders.filter(l => l !== lender)})
        setRefunds({...refunds})
    }
    return (
        <div className="grid gap-5 mt-6 mb-5">
            {lendersData.selectedLenders.map((lender, index) => (
                <>
                    <div key={lender} id={`${lender}-${SectionIds.REFUNDS}`}>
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
                                htmlFor={`${lender}-refund-year`}
                                className="mb-2.5 font-bold text-gray-900 dark:text-white block"
                            >
                                <div className={"flex justify-between items-end"}>
                                    <span className={"text-lg leading-tight"}>Select year</span>
                                    <span
                                        className={" w-fit gap-2 flex items-center justify-between bg-blue-100 text-blue-800 font-medium  px-2.5 py-1 rounded-full dark:bg-blue-900 dark:text-blue-300"}>
                {lender}
                                        <span role="button"
                                              className="dark:bg-gray-800 bg-blue-300  hover:bg-[#FFBDAD] hover:text-[#DE350B] h-5 w-5 rounded-full inline-flex items-center justify-center"
                                              onClick={() => removeLender(lender)}>
                <svg height="14" width="14" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path fill={"currentColor"}
                        d="M14.348 14.849c-0.469 0.469-1.229 0.469-1.697 0l-2.651-3.030-2.651 3.029c-0.469 0.469-1.229 0.469-1.697 0-0.469-0.469-0.469-1.229 0-1.697l2.758-3.15-2.759-3.152c-0.469-0.469-0.469-1.228 0-1.697s1.228-0.469 1.697 0l2.652 3.031 2.651-3.031c0.469-0.469 1.228-0.469 1.697 0s0.469 1.229 0 1.697l-2.758 3.152 2.758 3.15c0.469 0.469 0.469 1.229 0 1.698z"></path>
                </svg>
              </span>
              </span>
                                </div>

                            </label>
                            <FormControl className="w-full mui-select">
                                <Select
                                    id={`${lender}-refund-year`}
                                    name={`${lender}-refund-year`}
                                    className="p-1 bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    value={refunds[lender]?.year || ""}
                                    onChange={(e) => handleChange("year", lender, e.target.value)}
                                    displayEmpty
                                    // IconComponent={ExpandMoreIcon}
                                >
                                    <MenuItem sx={{fontSize: {xs: "16px", sm: '18px'}}} value="" disabled selected>
                                        Select...
                                    </MenuItem>
                                    <MenuItem value="Before 2019"
                                              sx={{fontSize: {xs: "16px", sm: '18px'}}}>Before 2019</MenuItem>
                                    <MenuItem value="2019" sx={{fontSize: {xs: "16px", sm: '18px'}}}>2019</MenuItem>
                                    <MenuItem value="2020" sx={{fontSize: {xs: "16px", sm: '18px'}}}>2020</MenuItem>
                                    <MenuItem value="2021" sx={{fontSize: {xs: "16px", sm: '18px'}}}>2021</MenuItem>
                                    <MenuItem value="2022" sx={{fontSize: {xs: "16px", sm: '18px'}}}>2022</MenuItem>
                                </Select>
                                <span className="form-icon"></span>
                            </FormControl>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 flex-col sm:flex-row w-full">
                            <CustomCurrencyField
                                id={`${lender}-amount`}
                                value={refunds[lender]?.amount + "" || ""}
                                label="Total amount received"
                                placeholder={" "}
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
                                    label="Tax deduction"
                                    placeholder={" "}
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
                   We have estimated the amount
of tax deducted based on
average values. If this amount
is incorrect, you can click to
update and enter manually.{" "}
                                            <a
                                                href="#"
                                                className="text-blue-600 dark:text-blue-500 underline"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setShowModal(true)
                                                }}
                                            >
                            Tell me more
                        </a>
                  </span>
                                    )}
                                </InputHelper>
                            </div>
                        </div>
                    </div>
                    {index < lendersData.selectedLenders.length - 1 &&
                        <div className={"border-b-2 border-gray-200 border-dashed dark:border-gray-700 my-3"}/>}
                </>
            ))}
            <TaxDeductionModal show={showModal} onClose={() => setShowModal(false)}/>
        </div>
    );
};

export default Refunds;
