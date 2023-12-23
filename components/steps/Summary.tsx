import {REFUNDS, UserData, useSystemValues} from "@/contexts/ValueContext";
import {ChangeEvent, FocusEvent, useEffect, useState} from "react";
import Utils from "@/libs/utils";
import EditableCurrencyField from "@/components/EditableCurrencyField";
import {calculateTaxDeduction} from "@/components/steps/Refunds";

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
            <div className="grid gap-4 mb-4 sm:gap-6 sm:mb-5">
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
        <div className="relative overflow-x-auto">
            <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-5">
                Your Claim(s)
            </h3>
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400  mb-4 sm:mb-5">
                <thead
                    className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400 text-center ">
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
                                className="px-6 py-7 font-medium whitespace-nowrap"
                            >
                                {refund.bank}
                            </th>
                            <td className="px-6 py-4 text-center ">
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
                                        className="mx-auto border-2 border-transparent rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-sm"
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
                            <td className="px-6 py-4 text-center">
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
                                        className={` mx-auto border-2 border-transparent rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-sm`}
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
                            <td className="px-6 py-4 text-center">
                                {editable ? (
                                    <div className="w-fit mui-select mx-auto">
                                        <select
                                            style={{
                                                width: "8ch",
                                                minWidth: "2ch",
                                                padding: "8px 5px",
                                            }}
                                            id={"editable-year-" + refund.bank}
                                            name="address"
                                            className="p-[15px] bg-gray-50 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            value={refunds[refund.bank]?.year || ""}
                                            onChange={(e) =>
                                                handleChange("year", refund.bank, e.target.value)
                                            }
                                            // displayEmpty
                                            // IconComponent={ExpandMoreIcon}
                                        >
                                            <option value="" disabled selected>
                                                Select Year
                                            </option>
                                            <option value="2019">2019</option>
                                            <option value="2020">2020</option>
                                            <option value="2021">2021</option>
                                            <option value="2022">2022</option>
                                        </select>
                                        <span className="form-icon"></span>
                                    </div>
                                ) : (
                                    <span
                                        className="mx-auto
                             border-2 border-transparent rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-sm"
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
                            <td className="px-6 py-4 text-center">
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
                                    className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block"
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
        1: true,
        2: true,
        3: true,
        4: true,
    });
    const allChecked =
        checkedboxes[1] && checkedboxes[2] && checkedboxes[3] && checkedboxes[4];
    const {userData, refunds, firstEvents, setSummaryConfirmed} =
        useSystemValues();

    useEffect(() => {
        setSummaryConfirmed(allChecked);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allChecked]);

    return (
        <div className="grid gap-5 mt-6 mb-5 ">
            <SummarySection title="Your details" fields={USER_DETAILS(userData)}/>
            {Utils.isObjectFilled(refunds) && <ClaimTable refunds={refunds}/>}
            <div className="p">
                <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-5">
                    Your consent
                </h3>
                <div className="flex items-start mb-4">
                    <div className="flex items-center h-5">
                        <input
                            id="checkbox-1"
                            type="checkbox"
                            value=""
                            checked={checkedboxes[1]}
                            className={`w-4 h-4 text-blue-600 bg-gray-100 ${
                                !firstEvents.summary && !checkedboxes[1]
                                    ? "border-red-600 "
                                    : "border-gray-300 dark:border-gray-600"
                            } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
                            onChange={(e) =>
                                setCheckedboxes({...checkedboxes, 1: e.target.checked})
                            }
                        />
                    </div>
                    <div className="ms-2 text-sm">
                        <label
                            htmlFor="checkbox-1"
                            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                        >
                            You confirm that the details submitted in this form are truthful
                            and comprehensive to the best of your understanding
                        </label>
                        <p
                            id="helper-checkbox-text"
                            className="text-xs font-normal text-gray-500 dark:text-gray-300"
                        >
                            {" "}
                            By submitting this form, you enter into an Agreement with
                            QuickTaxClaims Limited and acknowledge that QuickTaxClaims will
                            help you handle your tax refund claims. This may require sharing
                            your submitted data with our UK-based partners who are experts in
                            handling tax refund claims. We process your submitted data to
                            determine whether you might be entitled to a tax refund for your
                            PPI payout and/or for acting as an introducer and helping to
                            connect you with trusted Partners. We rely on contractual
                            necessity grounds under Article 6 UK GDPR. We share your data with
                            UK-based Service Providers(Partners) who specialise in managing
                            tax refund claims on your behalf. You can opt out of sharing your
                            data or exercise your statutory rights by emailing us at:
                            info@quicktaxclaims.com You can file a complaint with the UK ICO
                            on this{" "}
                            <a
                                className={"underline cursor-pointer"}
                                href={"https://ico.org.uk/make-a-complaint/"}
                                target={"__blank"}
                            >
                                page
                            </a>
                            .
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Summary;
