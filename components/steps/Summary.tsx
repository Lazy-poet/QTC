import {REFUNDS, UserData, useSystemValues} from "@/contexts/ValueContext";
import {useEffect, useState} from "react";
import Utils from "@/libs/utils";
import EditableCurrencyField from "@/components/EditableCurrencyField";
import {FormControl, MenuItem, Select} from "@mui/material";
import {Brands, STEP, ToastError} from "@/libs/constants";
import {toast} from "sonner";
import DropdownMenu, {Meatballs} from "@/components/Dropdown";

type Props = {
    fields: { key: string; value: string, step: STEP }[];
};
const UserDetailsTable = ({fields}: Props) => {

    const {setStep, setEditingSummary} = useSystemValues()
    return (
        <div className={"hidden table:table-header-group"}>
            <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
                Your details
            </h3>
            <div className="relative">
                <table className="w-full whitespace-nowrap text-left text-gray-500 dark:text-gray-400">
                    <tbody>
                    {fields.map((field) => {
                        return <tr key={`${field.key}`}
                                   className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 grid grid-cols-[150px_1fr_auto]">
                            <th scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {field.key}
                            </th>
                            <td className="px-6 py-4 truncate">
                                {field.value}
                            </td>
                            <td className="px-6 py-4 text-center">
                                <a
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setEditingSummary(true)
                                        setStep(field.step)
                                    }}
                                    className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block text-base"
                                >
                                    Edit
                                </a>
                            </td>
                        </tr>
                    })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ClaimTable = ({refunds}: { refunds: REFUNDS }) => {
    // const focusCol = (id: string) => {
    //     const el = document.getElementById(`row-${id}`);
    //     if (el) {
    //         setTimeout(() => {
    //             (el.children[1] as HTMLElement).focus();
    //         }, 0);
    //     }
    // };


    const [editableLender, _] = useState<string | null>(null);

    const arr = Object.keys(refunds).reduce((result, key) => {
        for (const {amount, year, tax_deduction} of refunds[key]) {
            result.push({bank: key, amount, year, tax_deduction})
        }
        return result
    }, [] as Record<string, any>[]);
    return (
        <div className="relative overflow-x-auto hidden table:table-header-group  ">
            <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
                Your claim(s)
            </h3>
            <div className="relative overflow-x-auto w-full">
                <table
                    className="w-full whitespace-nowrap text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
                    <thead
                        className="w-full text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400 text-center ">
                    <tr>
                        <th scope="col" className="px-6 py-3 ">
                            Lender
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Year
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Payout
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Tax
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
                                    className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                                >
                                    {refund.bank}
                                </th>
                                <td className="px-6 py-4 text-center">
                                    {editable ? (
                                        <FormControl className="w-full mui-select editable">
                                            <Select
                                                className="py-[5px] px-[2px] bg-gray-50 border border-gray-300 text-gray-900 text-base rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                value={refund.year || ""}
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
                                            className="mx-auto rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-base"
                                            style={{
                                                width: refund.amount.length + 2 + "ch",
                                                minWidth: "2ch",
                                                // padding: 5,
                                            }}
                                        >
                      {refund.year}
                    </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-center ">
                                    {editable ? (
                                        <EditableCurrencyField
                                            className={"hidden"}
                                            id={`editabble-${refund.bank}-amt`}
                                            value={refund.amount + "" || ""}
                                            label=""
                                            errorClass={
                                                Number(refund.amount.replace(/,/g, "")) > 0
                                                    ? ""
                                                    : "error"
                                            }
                                        />
                                    ) : (
                                        <span
                                            className="mx-auto rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-base"
                                            style={{
                                                width: (refund.amount.length || 0) + 2 + "ch",
                                                minWidth: "2-0= ch",
                                                // padding: 5,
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
                                            value={refund?.tax_deduction + "" || ""}
                                            label=""
                                            errorClass={
                                                Number(refund.tax_deduction.replace(/,/g, "")) > 0
                                                    ? ""
                                                    : "error"
                                            }
                                        />
                                    ) : (
                                        <span
                                            className={` mx-auto  rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-base`}
                                            style={{
                                                width: refund.tax_deduction.length + 2 + "ch",
                                                minWidth: "2ch",
                                                // padding: 5,
                                            }}
                                        >
                      {refund.tax_deduction}
                    </span>
                                    )}
                                </td>

                                <td className="px-6 py-4 text-center">
                                    {/*id is passed like this so we can extract both lender and year when we need them*/}
                                    <Meatballs id={`${refund.bank}-${refund.year}`}/>

                                </td>
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const USER_DETAILS = (details: UserData, brand: Brands) => {
    const {firstName, lastName, address, postCode, day, month, year, insurance, phone, email} = details;
    const initial_obj = {
        "Full name": {
            value: `${firstName} ${lastName}`,
            step: brand === Brands.QTC ? STEP.NAME : STEP.INIT
        },
        "Date of birth": {
            step: brand === Brands.QTC ? STEP.DOB : STEP.INIT, value: `${day}/${month}/${year}`
        },
        "NI number": {step: STEP.INSURANCE, value: insurance},

        Phone: {
            value: phone,
            step: brand === Brands.QTC ? STEP.PHONE : STEP.CONTACT
        },
        Email: {
            value: email,
            step: brand === Brands.QTC ? STEP.EMAIL : STEP.CONTACT
        },
        Address: {
            value: `${address.split(', ')[0]}, ${postCode}`,
            step: brand === Brands.QTC ? STEP.ADDRESS : STEP.CONTACT
        },

    };

    return Object.entries(initial_obj).map((entry) => ({
        key: entry[0],
        value: entry[1].value,
        step: entry[1].step
    }));
};

const Summary = () => {
    const [checkedboxes, setCheckedboxes] = useState({
        consent1: false,
        consent2: true,
        3: true,
        4: true,
    });
    const allChecked =
        checkedboxes['consent1'] && checkedboxes['consent2'] && checkedboxes[3] && checkedboxes[4];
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
        setSummaryConfirmed
    } =
        useSystemValues();

    const saveToLocalStorage = (data: Record<any, boolean>) => {
        localStorage.setItem("summary_checkboxes", JSON.stringify(data))
    }

    useEffect(() => {
        setSummaryConfirmed(allChecked);
        if (allChecked) {
            toast.dismiss(ToastError.SUMMARY_TERMS)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allChecked]);
    useEffect(() => {
        if (lendersData.firstEvent) return
        if (step === STEP.SUMMARY && !lendersData.selectedLenders.length) {
            setStep(STEP.LENDERS);
            setEditingSummary(true)
        }
        //eslint-disable-next-line
    }, [lendersData]);

    useEffect(() => {
        const checkboxes = localStorage.getItem('summary_checkboxes');
        if (checkboxes) {
            const data = JSON.parse(checkboxes) as any
            setCheckedboxes(data);
        }
    }, []);
    return (
        <div className="grid gap-5">
            <UserDetailsTable fields={USER_DETAILS(userData, brand!)}/>
            <MobileUserDetails/>
            {Utils.isObjectFilled(refunds) &&
                <>
                    <ClaimTable refunds={refunds}/>
                    <MobileClaimSection/>
                    <DropdownMenu/>
                </>}
            <div className="flex flex-col gap-3 items-start mt-1 text-sm">
                <div className={"w-fit"}
                     onClick={() => {
                         setCheckedboxes({...checkedboxes, consent1: !checkedboxes.consent1})
                         saveToLocalStorage({...checkedboxes, consent1: !checkedboxes.consent1})
                     }}>
                    <input
                        id="consent-radio-1"
                        type="checkbox"
                        value=""
                        checked={checkedboxes.consent1}
                        className={`w-4 h-4 text-blue-600 bg-gray-100 ${
                            !firstEvents.summary && !checkedboxes.consent1
                                ? "border-red-600 "
                                : "border-gray-300 dark:border-gray-600"
                        } w-4 h-4 text-blue-600 bg-gray-100 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 cursor-pointer`}
                        onChange={(e) =>
                            setCheckedboxes({...checkedboxes, consent1: e.target.checked})
                        }
                    />
                    <label
                        htmlFor="consent-radio-1"
                        className="ml-2 -mt-1 font-medium text-sm text-gray-500 dark:text-gray-300"
                        onClick={e => e.preventDefault()}
                    >
                        I confirm that the information voluntarily provided by me to Quick Tax Claims Limited (the
                        “Company”) through this form is true, accurate and correct to the best of my knowledge and
                        belief. By submitting this information to the Company, I acknowledge and agree with the
                        company’s{" "}
                        <a
                            href="#"
                            className="text-blue-600 dark:text-blue-500 underline"
                            onClick={(e) => {
                                e.preventDefault();
                                openPdf("Terms of Engagement.pdf");
                            }}
                        >
                            Terms of Engagement
                        </a>{" "}and authorise the Company to process my personal data in line with the Company’s{" "}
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
                        . I further authorise the Company to process my personal data for the purpose of submitting a
                        claim for an overpayment of tax on my behalf from HMRC, I agree to appoint the Company or its
                        representatives as my nominee in relation to the relevant claim, and I acknowledge and agree
                        that in consideration for its services the Company may charge me a commission of 48% of any
                        rebate received on my behalf from HMRC.
                    </label>
                </div>
                {/*<div>*/}
                {/*    <input*/}
                {/*        id="consent-radio-2"*/}
                {/*        type="radio"*/}
                {/*        value=""*/}
                {/*        checked={checkedboxes.consent2}*/}
                {/*        className={`w-4 h-4 text-blue-600 bg-gray-100 ${*/}
                {/*            !firstEvents.summary && !checkedboxes.consent2*/}
                {/*                ? "border-red-600 "*/}
                {/*                : "border-gray-300 dark:border-gray-600"*/}
                {/*        } w-4 h-4 text-blue-600 bg-gray-100 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}*/}
                {/*        onChange={(e) =>*/}
                {/*            setCheckedboxes({...checkedboxes, consent2: e.target.checked})*/}
                {/*        }*/}
                {/*    />*/}
                {/*    <label*/}
                {/*        htmlFor="consent-radio-2"*/}
                {/*        className="ml-2 -mt-1 font-medium text-gray-900 dark:text-gray-400"*/}
                {/*    >*/}
                {/*        I consent and authorise Quick Tax Claims Limited (the “Company”) to process the personal data*/}
                {/*        which I’ve provided to the Company using the above online form, including for the purpose of*/}
                {/*        further transfers of my personal data to third parties selected by the Company. I acknowledge*/}
                {/*        that such third parties may process my personal data at their discretion, including for*/}
                {/*        contacting me by texts, emails and/or calls. I further acknowledge that I may withhold my*/}
                {/*        consent at any time, by contacting the Company or the relevant third party.*/}
                {/*    </label>*/}
                {/*</div>*/}

            </div>

        </div>
    );
};


const MobileClaimSection = () => {
    const {refunds} = useSystemValues()
    const fields = (Object.keys(refunds) as (keyof REFUNDS)[]).reduce((acc, lender) => {
        for (const {amount, year, tax_deduction} of refunds[lender]) {
            acc.push({
                "Lender": lender,
                "Year": year,
                "Payout": amount,
                "Tax": tax_deduction,
            })
        }
        return acc
    }, [] as Record<"Lender" | "Year" | "Payout" | "Tax", string>[]);

    return (
        <div className={"block table:hidden"}>
            <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
                Your claim(s)
            </h3>
            <div className="grid gap-4 sm:gap-6">
                <dl className="border border-gray-200 rounded-lg dark:border-gray-700 bg-white dark:bg-gray-800">
                    {fields.map((field, index) => {
                        return <div
                            className={`relative py-4 ${index === fields.length - 1 ? "" : " border-b "} dark:border-gray-700`}
                            key={field.Lender + field.Year + index}>
                            <div
                                className={" mb-4 sm:mb-5 px-6 "}>
                                <dt className="mb-2 font-medium text-gray-900 dark:text-white ">
                                    Lender
                                </dt>
                                <dd className="leading-none text-gray-500 dark:text-gray-400">
                                    {field.Lender}
                                </dd>
                            </div>
                            <div
                                className={" mb-4 sm:mb-5 px-6 "}>
                                <dt className="mb-2 font-medium text-gray-900 dark:text-white ">
                                    Year
                                </dt>
                                <dd className="leading-none text-gray-500 dark:text-gray-400">
                                    {field.Year}
                                </dd>
                            </div>
                            <div
                                className={"mb-4 sm:mb-5 px-6 "}>
                                <dt className="mb-2 font-medium text-gray-900 dark:text-white ">
                                    Payout
                                </dt>
                                <dd className="leading-none text-gray-500 dark:text-gray-400">
                                    {field.Payout}
                                </dd>
                            </div>
                            <div
                                className={"px-6 "}>
                                <dt className="mb-2 font-medium text-gray-900 dark:text-white ">
                                    Tax
                                </dt>
                                <dd className=" leading-none text-gray-500 dark:text-gray-400">
                                    {field.Tax}
                                </dd>
                            </div>
                            <div
                                className={`absolute top-2 right-4`}>

                                <Meatballs id={`${field.Lender}-${field.Year}`}/>
                            </div>
                        </div>

                    })}
                </dl>
            </div>
        </div>
    );
};
const MobileUserDetails = () => {
    const {userData, brand, setEditingSummary, setStep} = useSystemValues()
    const fields = USER_DETAILS(userData, brand!)
    return (
        <div className={"table:hidden"}>
            <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
                Your details
            </h3>
            <div className="grid gap-4 sm:gap-6">
                <dl className="border border-gray-200 rounded-lg dark:border-gray-700 bg-white dark:bg-gray-800 max-w-[calc(100vw-40px)] sm:max-w-[calc(100vw-72px)]">
                    {fields.map((field, index) => {
                        return <div
                            className={`relative py-4 ${index === fields.length - 1 ? "" : " border-b "} dark:border-gray-700`}
                            key={field.key}>
                            <div
                                className={"px-6 "}>
                                <dt className="mb-2 font-medium text-gray-900 dark:text-white ">
                                    {field.key}
                                </dt>
                                <dd className="leading-none text-gray-500 dark:text-gray-400 mx-w-5/6 truncate pr-6">
                                    {field.value}
                                </dd>
                            </div>
                            <div
                                className={`absolute top-1/2 -translate-y-1/2 right-4`}>
                                <a
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setEditingSummary(true)
                                        setStep(field.step)
                                    }}
                                    className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block text-base"
                                >
                                    Edit
                                </a>
                            </div>
                        </div>

                    })}
                </dl>
            </div>
        </div>
    );
};

export default Summary;
