import {ChangeEvent, useEffect, useState} from "react";
import CustomCurrencyField from "../CustomCurrencyField";
import {FormControl, MenuItem, Select} from "@mui/material";
import {REFUNDS, useSystemValues} from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";
import TaxDeductionModal from "../TaxDeductionModal";
import {SectionIds, STEP} from "@/libs/constants";
import {toast} from "sonner";
import Utils from "@/libs/utils";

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

    const {
        setStepValid,
        lendersData,
        refunds,
        setRefunds,
        step,
        setStep,
        payoutDone,
        setPayoutDone,
        firstEvents
    } = useSystemValues();
    const [showModal, setShowModal] = useState(false);

    const can_proceed =
        lendersData.selectedLenders.length > 0 &&
        lendersData.selectedLenders.every((lender) => {
            return refunds[lender].every(refund => Utils.validateRefund(refund)) && payoutDone[lender]
        })
    useEffect(() => {
        setStepValid((prevState) => ({
            ...prevState,
            [STEP.REFUNDS]: can_proceed,
            [STEP.SUMMARY]: can_proceed,
        }));
        //eslint-disable-next-line
    }, [can_proceed]);

    useEffect(() => {
        if (step === STEP.REFUNDS && lendersData.selectedLenders.length === 0) {
            setStep(STEP.LENDERS);
        }
        //eslint-disable-next-line
    }, [lendersData]);

    useEffect(() => {
        for (const lender of lendersData.selectedLenders) {
            if (payoutDone[lender]) {
                toast.dismiss(`${lender}-payout-done-toast`)
            }
            for (let index = 0; index < refunds[lender].length; index++) {
                const refund = refunds[lender][index]
                if (+refund?.tax_deduction.replace(/,/g, "") > 0) {
                    toast.dismiss(`${lender}-${index}-refund-tax-toast`);
                }
                if (+refund?.amount.replace(/,/g, "") > 0) {
                    toast.dismiss(`${lender}-${index}-refund-amount-toast`);

                }
                if (refund?.year) {
                    toast.dismiss(`${lender}-${index}-refund-year-toast`);
                }
            }
        }
        //eslint-disable-next-line
    }, [refunds, payoutDone]);
    return (
        <div className="grid gap-5 mt-6 mb-5">
            {lendersData.selectedLenders.map((lender, index) => (
                <div key={lender} className={"flex flex-col gap-5"}>{
                    refunds[lender]?.map((refund, index) => <RefundSection {...{
                        lender,
                        index,
                        setShowModal,
                        refund
                    }} key={`${lender}-${index}`}/>)
                }
                    <div>
                        <a href="#"
                           onClick={(e) => {
                               e.preventDefault();
                               if (refunds[lender].length === 5 || payoutDone[lender]) {
                                   return
                               }
                               refunds[lender].push({
                                   year: "",
                                   amount: "",
                                   tax_deduction: "",
                                   firstEvent: {
                                       year: true,
                                       amount: true,
                                       tax_deduction: true,
                                   },
                               })
                               if (refunds[lender].length === 5) {
                                   setPayoutDone({...payoutDone, [lender]: true})
                               }
                               setRefunds({...refunds})
                           }}
                           className={`w-fit mb-4 flex items-center flex-shrink-0 text-base font-medium text-primary-600 dark:text-primary-500  ${refunds[lender].length === 5 || payoutDone[lender] ? "cursor-not-allowed opacity-50 text-[currentColor] dark:text-[currentColor] no-underline" : "underline"}`}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"
                                 className="mr-2"
                                 aria-hidden="true"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd"
                                      d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM9 5C9 4.73478 8.89464 4.48043 8.70711 4.29289C8.51957 4.10536 8.26522 4 8 4C7.73478 4 7.48043 4.10536 7.29289 4.29289C7.10536 4.48043 7 4.73478 7 5V7H5C4.73478 7 4.48043 7.10536 4.29289 7.29289C4.10536 7.48043 4 7.73478 4 8C4 8.26522 4.10536 8.51957 4.29289 8.70711C4.48043 8.89464 4.73478 9 5 9H7V11C7 11.2652 7.10536 11.5196 7.29289 11.7071C7.48043 11.8946 7.73478 12 8 12C8.26522 12 8.51957 11.8946 8.70711 11.7071C8.89464 11.5196 9 11.2652 9 11V9H11C11.2652 9 11.5196 8.89464 11.7071 8.70711C11.8946 8.51957 12 8.26522 12 8C12 7.73478 11.8946 7.48043 11.7071 7.29289C11.5196 7.10536 11.2652 7 11 7H9V5Z"
                                />
                            </svg>


                            Add another payout for {lender}
                        </a>
                        <div className={"flex items-center w-fit"} onClick={() => {
                            setPayoutDone({
                                ...payoutDone,
                                [lender]: !payoutDone[lender] && refunds[lender].length < 5
                            })
                        }
                        }>
                            <input
                                id={`payout-done-${lender}`}
                                type="checkbox"
                                value=""
                                className={`w-4 h-4 mr-2 text-blue-600 bg-gray-100 ${
                                    !firstEvents.refunds && !payoutDone[lender]
                                        ? "border-red-600 "
                                        : "border-gray-300 dark:border-gray-600"
                                }w-4 h-4 text-blue-600 bg-gray-100 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
                                checked={payoutDone[lender] || refunds[lender].length === 5}
                                onChange={(e) => {
                                    setPayoutDone({...payoutDone, [lender]: e.target.checked})
                                }
                                }
                            />
                            <label
                                htmlFor={`payout-done-${lender}`}
                                className="font-medium text-gray-900 dark:text-gray-400 cursor-pointer"
                                onClick={e => e.preventDefault()}
                            >
                                <span>I don&apos;t have another payout for {lender}</span>
                            </label>
                        </div>
                    </div>

                    {index < lendersData.selectedLenders.length - 1 && (
                        <div
                            className={
                                "border-b-2 border-gray-200 border-dashed dark:border-gray-700 my-3"
                            }
                        />
                    )}
                </div>

            ))}
            <TaxDeductionModal show={showModal} onClose={() => setShowModal(false)}/>
        </div>
    );
};
const RefundSection = ({refund, lender, index, setShowModal}: {
    refund: REFUNDS[string][number],
    lender: string,
    index: number,
    setShowModal: (v: boolean) => void
}) => {
    const {
        lendersData,
        setLendersData,
        refunds,
        setRefunds,
    } = useSystemValues();
    const REFUND_YEARS = ['Before 2019', '2019', '2020', '2021', '2022']
    const removeLender = () => {
        refunds[lender] = refunds[lender].filter((_, idx) => idx !== index)
        toast.dismiss(`${lender}-${index}-refund-tax-toast`);
        toast.dismiss(`${lender}-${index}-refund-amount-toast`);
        toast.dismiss(`${lender}-${index}-refund-year-toast`);
        toast.dismiss(`${lender}-payout-done-toast`)

        if (refunds[lender].length === 0) {
            setLendersData({
                ...lendersData,
                selectedLenders: lendersData.selectedLenders.filter((l) => l !== lender),
            });
        }

        setRefunds({...refunds});
    };
    const handleChange = (
        field: "year" | "amount" | "tax_deduction",
        lender: string,
        value: string
    ) => {

        setRefunds((prev) => ({
            ...prev,
            [lender]: prev[lender].map((lendr, idx) => idx === index ? {
                ...lendr, [field]: value, firstEvent: {
                    ...lendr.firstEvent,
                    [field]: false,
                }
            } : lendr)
        }));
    };
    const selectedYears = Object.keys(refunds).map(key => refunds[key].map((refund, index) => (
        {lender: key, year: refund.year, index}
    ))).flat();
    return <>
        <div key={lender} id={`${lender}-${index}-${SectionIds.REFUNDS}`}>
            <div
                className={`mb-5 ${
                    refund?.firstEvent?.year
                        ? ""
                        : refund?.year
                            ? "success"
                            : "error"
                }`}
            >
                <label
                    htmlFor={`${lender}-${index}-refund-year`}
                    className="mb-2.5 font-bold text-gray-900 dark:text-white block"
                >
                    <div className={"flex justify-between items-end"}>
                        <span className={"text-lg leading-tight"}>Select year</span>
                        <span
                            className={
                                " w-fit gap-2 flex items-center justify-between bg-blue-100 text-blue-800 font-medium  px-3 py-1.5 rounded-full dark:bg-blue-900 dark:text-blue-300"
                            }
                        >
                    {lender}
                            <span
                                role="button"
                                className="dark:bg-gray-800 bg-blue-300  hover:bg-[#FFBDAD] hover:text-[#DE350B] h-5 w-5 rounded-full inline-flex items-center justify-center"
                                onClick={removeLender}
                            >
                      <svg
                          height="14"
                          width="14"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                          focusable="false"
                      >
                        <path
                            fill={"currentColor"}
                            d="M14.348 14.849c-0.469 0.469-1.229 0.469-1.697 0l-2.651-3.030-2.651 3.029c-0.469 0.469-1.229 0.469-1.697 0-0.469-0.469-0.469-1.229 0-1.697l2.758-3.15-2.759-3.152c-0.469-0.469-0.469-1.228 0-1.697s1.228-0.469 1.697 0l2.652 3.031 2.651-3.031c0.469-0.469 1.228-0.469 1.697 0s0.469 1.229 0 1.697l-2.758 3.152 2.758 3.15c0.469 0.469 0.469 1.229 0 1.698z"
                        ></path>
                      </svg>
                    </span>
                  </span>
                    </div>
                </label>
                <FormControl className="w-full mui-select">
                    <Select
                        id={`${lender}-${index}-refund-year`}
                        name={`${lender}-${index}-refund-year`}
                        className="p-1 bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        value={refund?.year || ""}
                        onChange={(e) => handleChange("year", lender, e.target.value)}
                        displayEmpty
                        // IconComponent={ExpandMoreIcon}
                    >
                        <MenuItem
                            sx={{fontSize: {xs: "16px", sm: "18px"}}}
                            value=""
                            disabled
                            selected
                        >
                            Select...
                        </MenuItem>
                        {REFUND_YEARS.map(key => <MenuItem
                            value={key}
                            sx={{fontSize: {xs: "16px", sm: "18px"}}}
                            key={key}
                            disabled={!!selectedYears.find(({
                                                                year,
                                                                lender: lendr,
                                                                index: idx
                                                            }) => year === key && lendr === lender && index !== idx)}
                        >
                            {key}
                        </MenuItem>)}
                    </Select>
                    <span className="form-icon"></span>
                </FormControl>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 flex-col sm:flex-row w-full">
                <CustomCurrencyField
                    id={`${lender}-${index}-amount`}
                    value={refund?.amount + "" || ""}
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
                                [lender]: prev[lender].map((lendr, idx) => idx === index ? {
                                    ...lendr, firstEvent: {
                                        ...lendr.firstEvent,
                                        tax_deduction: true
                                    }
                                } : lendr)
                            }));

                        }
                    }}
                    errorClass={
                        refund?.firstEvent?.amount
                            ? ""
                            : !!refund?.amount &&
                            Number(refund.amount.replace(/,/g, "")) > 0
                                ? "success"
                                : "error"
                    }
                    helperClass={
                        refund?.firstEvent?.amount
                            ? ""
                            : !!refund?.amount &&
                            Number(refund.amount.replace(/,/g, "")) > 0
                                ? "success"
                                : "error"
                    }
                    helperText={
                        !refund?.firstEvent?.amount &&
                        !refund?.amount
                            ? "Please enter the total PPI refund amount."
                            : ""
                    }
                />
                <div className="sm:col-span-2">
                    <CustomCurrencyField
                        id={`${lender}-${index}-tax`}
                        value={refund?.tax_deduction + "" || ""}
                        label="Tax deduction"
                        placeholder={" "}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            handleChange("tax_deduction", lender, e.target.value)
                        }
                        errorClass={
                            refund?.firstEvent?.tax_deduction
                                ? ""
                                : !!refund?.tax_deduction &&
                                Number(
                                    refund.tax_deduction.replace(/,/g, "")
                                ) > 0
                                    ? "success"
                                    : "error"
                        }
                        helperClass={
                            refund?.firstEvent?.tax_deduction
                                ? ""
                                : !!refund?.tax_deduction &&
                                Number(
                                    refund.tax_deduction.replace(/,/g, "")
                                ) > 0
                                    ? "success"
                                    : "error"
                        }
                        // helperText={
                        // !refund?.firstEvent?.tax_deduction &&
                        // !refund?.tax_deduction
                        //     ? "Please enter the tax deduction amount."
                        //     : ""
                        // }
                        noHelper
                    />
                    {!(
                        refund?.firstEvent?.tax_deduction ||
                        refund?.tax_deduction
                    ) && (
                        <InputHelper
                            error={
                                !refund?.firstEvent?.tax_deduction &&
                                !refund?.tax_deduction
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
                            !refund?.firstEvent?.tax_deduction &&
                            !refund?.tax_deduction
                        }
                    >
                        {(refund?.firstEvent?.tax_deduction ||
                            refund?.tax_deduction) && (
                            <span className=" whitespace-pre-line ">
                      We have estimated the amount of tax deducted based on
                      average values. If this amount is incorrect, you can click
                      to update and enter manually.{" "}
                                <a
                                    href="#"
                                    className="text-blue-600 dark:text-blue-500 underline"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setShowModal(true);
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

    </>
}
export default Refunds;
