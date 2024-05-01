import React, {useEffect} from "react";
import CreatableSelect from "react-select/creatable";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP, ToastError} from "@qtc-repo/common/constants";
import {toast} from "sonner";
import InputHelper from "@qtc-repo/ui/components/Form/InputHelper";
import {THEME, useThemeContext} from "@qtc-repo/common/contexts/ThemeContext";

const LENDERS = [
    "Abbey National",
    "Alliance & Leicester",
    "Barclays",
    "Bank of Scotland",
    "Barclaycard",
    "Black Horse",
    "Capital One",
    "Clydesdale Bank",
    "Egg",
    "Halifax",
    "HSBC",
    "Lloyds Bank",
    "M&S",
    "MBNA",
    "Mint",
    "Nationwide",
    "NatWest",
    "Northern Rock",
    "RBS",
    "Santander",
    "The Co-operative",
    "Yorkshire Bank",
    "",
];

const Lenders = () => {
    const {lendersData, setLendersData, refunds, setRefunds, setStepValid} =
        useSystemValues();
    const {theme} = useThemeContext()

    const valid = !!lendersData.selectedLenders.length;
    useEffect(() => {
        setStepValid(prev => ({...prev, [STEP.LENDERS]: valid}))
        if (valid) {
            toast.dismiss(ToastError.LENDER)
        }
        //eslint-disable-next-line
    }, [valid]);

    useEffect(() => {
        if (!lendersData.firstEvent) {
            localStorage.setItem("lenders_data", JSON.stringify(lendersData))
            localStorage.setItem("refunds_data", JSON.stringify(refunds))
        }
    }, [lendersData, refunds]);
    const handleChange = (values: string[]) => {
        setLendersData({
            firstEvent: false,
            selectedLenders: values,
        });

        for (const key in refunds) {
            if (!values.includes(key)) {
                delete refunds[key];
            }
        }
        for (const value of values) {
            if (!(value in refunds) || refunds[value].length === 0) {
                refunds[value] = [{
                    year: "",
                    amount: "",
                    tax_deduction: "",
                    firstEvent: {
                        year: true,
                        amount: true,
                        tax_deduction: true,
                    },
                }];
            }
        }

        setRefunds({...refunds});
    };

    return (
        <div>
            <p
                className={`text-lg mb-2 font-bold text-gray-900 dark:text-white ${
                    !lendersData.firstEvent && !lendersData.selectedLenders.length
                        ? "error"
                        : ""
                }`}
            >
                {" "}
                Select lenders
            </p>
            <CreatableSelect
                instanceId={"custom-select"}
                styles={{
                    control: (base, state) => ({
                        ...base,
                        background: theme === THEME.LIGHT ? lendersData.firstEvent || state.isFocused ? "#f9fafb" : lendersData.selectedLenders.length ? "#f3faf7" : "#fdf2f2" : "#374151",
                        color: "#9ca3af",
                        border: state.isFocused
                            ? "1px solid #3f83f8"
                            : lendersData.firstEvent
                                ? `1px solid ${theme === THEME.LIGHT ? "#D1D5DB" : "#4B5563"}`
                                : !lendersData.selectedLenders.length
                                    ? "1px solid #f05252"
                                    : "1px solid #0e9f6e",
                        boxShadow: 'none',
                        padding: "5px",
                        borderRadius: "8px",
                        ":hover": {
                            outline: "none",
                            transform: state.isFocused ? "none" : "",
                            border: state.isFocused
                                ? "1px solid #3f83f8"
                                : lendersData.firstEvent
                                    ? `1px solid ${theme === THEME.LIGHT ? "#D1D5DB" : "#4B5563"}`
                                    : !lendersData.selectedLenders.length
                                        ? "1px solid #f05252"
                                        : "1px solid #0e9f6e",
                            boxShadow: 'none'

                        },
                    }),
                    input: (base) => ({
                        ...base,
                        height: '42px',
                        fontSize: '18px',
                        outline: "none",
                        border: "none"

                    }),
                    menu: (base) => ({
                        ...base,
                        fontSize: '18px',
                        padding: '8px 12px',
                        background: theme === THEME.DARK ? '#374151' : "#F9FAFB",


                    }),
                    option: (base, {isFocused}) => ({
                        ...base,
                        background: isFocused ? '#CECECE' : 'transparent',
                        color: isFocused ? '#101010' : theme === THEME.DARK ? '#FFFFFF' : "#111827",
                        paddingLeft: '2px',

                    }),
                    multiValue: (base) => ({
                        ...base,
                        background: theme === THEME.LIGHT ? "#E1EFFE" : "#233876",
                        color: theme === THEME.LIGHT ? "#1E429F" : "#A4CAFE",
                        padding: "6px 12px",
                        borderRadius: "20px",
                        '> div:first-child': {
                            padding: 0,
                            paddingLeft: 0,
                        }
                    }),
                    multiValueRemove: (base) => ({
                        ...base,
                        background: theme === THEME.LIGHT ? "#A4CAFE" : "#1F2937",
                        height: '20px',
                        width: '20px',
                        borderRadius: '50%',
                        margin: "auto 0px auto 8px",
                        padding: 0,
                        display: 'grid',
                        placeItems: 'center',

                    }),

                    multiValueLabel: (base) => ({
                        ...base,
                        color: theme === THEME.LIGHT ? "#1E429F" : "#A4CAFE",
                        fontSize: '18px',
                        fontWeight: 500
                    }),
                    placeholder: (base) => ({
                        ...base,
                        marginLeft: "5px",
                        fontSize: '18px',
                        color: "#6B7280",
                        opacity: theme === THEME.DARK ? 0.75 : 0.25,
                        '@media (min-width: 640px)': {
                            fontSize: "18px",
                        }
                    }),
                }}
                formatCreateLabel={(val) => (
                    <span>create new &ldquo;{val}&rdquo;</span>
                )}
                value={lendersData.selectedLenders.map((lender) => ({
                    label: lender,
                    value: lender,
                }))}
                onChange={(values) => handleChange(values.map(({value}) => value))}
                isMulti
                options={LENDERS.map((lender) => ({value: lender, label: lender}))}
            />
            <InputHelper
                error={!lendersData.firstEvent && !lendersData.selectedLenders.length}
                text="Select an option from the dropdown or type to search. You can also create a new option by typing and selecting 'Create new'"/>
        </div>
    );
};

export default Lenders;
