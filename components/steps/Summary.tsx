import {REFUNDS, UserData, useSystemValues} from "@/contexts/ValueContext";
import {ChangeEvent, FocusEvent, useEffect, useState} from "react";
import Utils from "@/libs/utils";
import EditableCurrencyField from "@/components/EditableCurrencyField";
import {calculateTaxDeduction} from "@/components/steps/Refunds";
import {FormControl, MenuItem, Select} from "@mui/material";
import {STEP, ToastError} from "@/libs/constants";
import {toast} from "sonner";

type Props = {
    title: string;
    fields: { key: string; value: string }[];
};
const SummarySection = ({title, fields}: Props) => {
    return (
        <>
            <h3 className="font-semibold text-gray-900 text-lg dark:text-white">
                {title}
            </h3>
            <div className="grid gap-4 sm:gap-6">
                <dl className="p-4 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
                    {fields.map((field, index) => (
                        <div key={`${field.key}-${index}`}>
                            <dt className="mb-2 leading-none text-gray-500 dark:text-gray-400">
                                {field.key}
                            </dt>
                            <dd className="mb-4 font-medium text-gray-900 sm:mb-5 dark:text-white ">
                                {field.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </>
    );
};

const ClaimTable = ({refunds}: { refunds: REFUNDS }) => {
    const {setRefunds} = useSystemValues();
    const focusCol = (id: string) => {
        const el = document.getElementById(`row-${id}`);
        if (el) {
            setTimeout(() => {
                (el.children[1] as HTMLElement).focus();
            }, 0);
        }
    };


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
    const [editableLender, setEditableLender] = useState<string | null>(null);

    const arr = Object.keys(refunds).map((key) => ({
        bank: key,
        amount: refunds[key].amount,
        year: refunds[key].year,
        tax_deduction: refunds[key].tax_deduction,
    }));
    return (
        <> <h3 className="font-semibold text-gray-900 text-lg dark:text-white">
            Your claim(s)
        </h3>
            <div className="relative overflow-x-auto">
                <table
                    className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead
                        className="text-lg text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400 text-center ">
                    <tr>
                        <th scope="col" className="px-6 py-3">
                            Lender
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Payout
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Tax
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Year
                        </th>
                        <th scope="col" className="px-6 py-3"></th>
                    </tr>
                    </thead>
                    <tbody>
                    {arr.map((refund, index) => {
                        const editable = editableLender === refund.bank;
                        return (
                            <tr
                                className={`border-b dark:border-gray-700 bg-white dark:bg-gray-800 text-center`}
                                key={`${refund.bank}-${index}`}
                                id={`row-${refund.bank}`}
                            >
                                <th
                                    scope="row"
                                    className="px-5 py-7 font-medium text-gray-900 whitespace-nowrap dark:text-white text-base"
                                >
                                    {refund.bank}
                                </th>
                                <td className="px-5 py-4 text-center ">
                                    {editable ? (
                                        <EditableCurrencyField
                                            className={"hidden"}
                                            id={`editabble-${refund.bank}-amt`}
                                            value={refunds[refund.bank]?.amount + "" || ""}
                                            label=""
                                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                                handleChange("amount", refund.bank, e.target.value);
                                                if (Number(e.target.value.replace(",", "")) > 0) {
                                                    handleChange(
                                                        "tax_deduction",
                                                        refund.bank,
                                                        calculateTaxDeduction(e.target.value)
                                                    );
                                                } else {
                                                    handleChange("tax_deduction", refund.bank, "");
                                                    setRefunds((prev) => ({
                                                        ...prev,
                                                        [refund.bank]: {
                                                            ...prev[refund.bank],
                                                            firstEvent: {
                                                                ...prev[refund.bank].firstEvent,
                                                                tax_deduction: true,
                                                            },
                                                        },
                                                    }));
                                                }
                                            }}
                                            onBlur={(e: FocusEvent<HTMLInputElement>) => {
                                                handleChange("amount", refund.bank, e.target.value);
                                            }}
                                            errorClass={
                                                Number(refund.amount.replace(/,/g, "")) > 0
                                                    ? ""
                                                    : "error"
                                            }
                                        />
                                    ) : (
                                        <span
                                            className="mx-auto border-2 border-transparent rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-base"
                                            style={{
                                                width: (refund.amount.length || 0) + 2 + "ch",
                                                minWidth: "2-0= ch",
                                                padding: 5,
                                            }}
                                        >
                      {refund.amount}
                    </span>
                                    )}
                                </td>
                                <td className="px-5 py-4 text-center">
                                    {editable ? (
                                        <EditableCurrencyField
                                            id={`editabble-${refund.bank}-taxd`}
                                            value={refunds[refund.bank]?.tax_deduction + "" || ""}
                                            label=""
                                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                                handleChange(
                                                    "tax_deduction",
                                                    refund.bank,
                                                    e.target.value
                                                );
                                            }}
                                            onBlur={(e: FocusEvent<HTMLInputElement>) => {
                                                handleChange(
                                                    "tax_deduction",
                                                    refund.bank,
                                                    e.target.value
                                                );
                                            }}
                                            errorClass={
                                                Number(refund.tax_deduction.replace(/,/g, "")) > 0
                                                    ? ""
                                                    : "error"
                                            }
                                        />
                                    ) : (
                                        <span
                                            className={` mx-auto border-2 border-transparent rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-base`}
                                            style={{
                                                width: refund.tax_deduction.length + 2 + "ch",
                                                minWidth: "2ch",
                                                padding: 5,
                                            }}
                                        >
                      {refund.tax_deduction}
                    </span>
                                    )}
                                </td>
                                <td className="px-5 py-4 text-center">
                                    {editable ? (
                                        <FormControl className="w-full mui-select editable">
                                            <Select
                                                id="address"
                                                name="address"
                                                className="py-[5px] px-[2px] bg-gray-50 border border-gray-300 text-gray-900 text-base rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                value={refund.year || ""}
                                                onChange={(e) => handleChange("year", refund.bank, e.target.value)}
                                                displayEmpty
                                            >
                                                <MenuItem sx={{fontSize: '16px'}} value="" disabled selected>
                                                    Select Year
                                                </MenuItem>
                                                <MenuItem sx={{fontSize: '16px'}} value="2019">2019</MenuItem>
                                                <MenuItem sx={{fontSize: '16px'}} value="2020">2020</MenuItem>
                                                <MenuItem sx={{fontSize: '16px'}} value="2021">2021</MenuItem>
                                                <MenuItem sx={{fontSize: '16px'}} value="2022">2022</MenuItem>
                                            </Select>
                                            <span className="form-icon"></span>
                                        </FormControl>
                                    ) : (
                                        <span
                                            className="mx-auto
                             border-2 border-transparent rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-base"
                                            style={{
                                                width: refund.amount.length + 2 + "ch",
                                                minWidth: "2ch",
                                                padding: 5,
                                            }}
                                        >
                      {refund.year}
                    </span>
                                    )}
                                </td>
                                <td className="px-5 py-4 text-center">
                                    <a
                                        onClick={(e) => {
                                            e.preventDefault();
                                            let lender = refund.bank;
                                            if (editable) {
                                                const can_save = refunds[lender]?.amount &&
                                                    Number(refunds[lender].amount.replace(/,/g, "")) > 0 &&
                                                    Number(refunds[lender].tax_deduction.replace(/,/g, "")) > 0;
                                                if (can_save) {
                                                    setEditableLender(null);
                                                }
                                            } else {
                                                setEditableLender(refund.bank);
                                                focusCol(refund.bank);
                                            }
                                        }}
                                        className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block text-base"
                                    >
                                        {editable ? "Save" : "Edit"}
                                    </a>
                                </td>
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
        </>
    );
};

const USER_DETAILS = (details: UserData) => {
    const {firstName, lastName, address, day, month, year, insurance} = details;
    const initial_obj = {
        "Full name": `${firstName} ${lastName}`,
        Address: address,
        "Date of birth": `${day}/${month}/${year}`,
        "NI Number": insurance,
    };

    return Object.entries(initial_obj).map((entry) => ({
        key: entry[0],
        value: entry[1],
    }));
};

const Summary = () => {
    const [checkedboxes, setCheckedboxes] = useState({
        consent: false,
        2: true,
        3: true,
        4: true,
    });
    const allChecked =
        checkedboxes['consent'] && checkedboxes[2] && checkedboxes[3] && checkedboxes[4];
    const {lendersData, openPdf, step, userData, refunds, firstEvents, setSummaryConfirmed} =
        useSystemValues();

    useEffect(() => {
        setSummaryConfirmed(allChecked);
        if (allChecked) {
            toast.dismiss(ToastError.SUMMARY_TERMS)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allChecked]);
    const can_proceed = lendersData.selectedLenders.length && lendersData.selectedLenders.every((lender) => {
        return (
            refunds[lender]?.amount &&
            Number(refunds[lender].amount.replace(/,/g, "")) > 0 &&
            Number(refunds[lender].tax_deduction.replace(/,/g, "")) > 0 &&
            refunds[lender]?.year
        );
    });
    useEffect(() => {
        if (can_proceed) {
            toast.dismiss(ToastError.SUMMARY)
            toast.dismiss(ToastError.Refunds)
        }
    }, [can_proceed]);
    if (step !== STEP.SUMMARY) return null;
    return (
        <div className="grid gap-5 mt-6 mb-5 ">
            <SummarySection title="Your details" fields={USER_DETAILS(userData)}/>
            {Utils.isObjectFilled(refunds) && <ClaimTable refunds={refunds}/>}
            <div className="flex items-start mb-4 mt-1 text-sm">
                <input
                    id="consent-radio"
                    type="checkbox"
                    value=""
                    checked={checkedboxes.consent}
                    className={`w-4 h-4 text-blue-600 bg-gray-100 ${
                        !firstEvents.summary && !checkedboxes.consent
                            ? "border-red-600 "
                            : "border-gray-300 dark:border-gray-600"
                    } w-4 h-4 text-blue-600 bg-gray-100 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
                    onChange={(e) =>
                        setCheckedboxes({...checkedboxes, consent: e.target.checked})
                    }
                />
                <label
                    htmlFor="consent-radio"
                    className="ml-2 -mt-1 font-medium text-gray-900 dark:text-gray-400"
                >
                    I confirm that the information displayed and summarised in this form is voluntarily supplied by me
                    and I know them to be true to the best of my knowledge and belief. By clicking Submit, I hereby
                    authorise and nominate QuickTaxClaims and their authorised representatives to process my PPI tax
                    refund claims on my behalf and charge 48% of any rebate received from HMRC as their commission. I
                    further understand certain processing of my personal data will be made in accordance with the
                    QuickTaxClaims {" "} <a
                    href="#"
                    className="text-blue-600 dark:text-blue-500 hover:underline"
                    onClick={(e) => {
                        e.preventDefault();
                        openPdf("Terms & Conditions.pdf");
                    }}
                >
                    Terms of Engagement
                </a>{" "}and
                    <a
                        href="#"
                        className="text-blue-600 dark:text-blue-500 hover:underline"
                        onClick={(e) => {
                            e.preventDefault();
                            openPdf("privacy-policy.pdf");
                        }}
                    >
                        {" "}Privacy Policy
                    </a>
                    , and I agree that I have read and accepted the same.
                </label>
            </div>

        </div>
    );
};

export default Summary;
