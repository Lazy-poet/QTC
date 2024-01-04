import React, {useEffect} from "react";
import CreatableSelect from "react-select/creatable";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP, ToastError} from "@/libs/constants";
import {toast} from "sonner";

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

    const valid = !!lendersData.selectedLenders.length;
    useEffect(() => {
        setStepValid(prev => ({...prev, [STEP.LENDERS]: valid}))
        if (valid) {
            toast.dismiss(ToastError.LENDER)
        }
        //eslint-disable-next-line
    }, [valid]);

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
            if (!(value in refunds)) {
                refunds[value] = {
                    year: "",
                    amount: "",
                    tax_deduction: "",
                    firstEvent: {
                        year: true,
                        amount: true,
                        tax_deduction: true,
                    },
                };
            }
        }

        setRefunds({...refunds});
    };

    return (
        <div>
            <p
                className={`mt-8 mb-2 text-lg font-bold text-gray-900 dark:text-white ${
                    !lendersData.firstEvent && !lendersData.selectedLenders.length
                        ? "error"
                        : ""
                }`}
            >
                {" "}
                Select Lenders
            </p>
            <CreatableSelect
                instanceId={"custom-select"}
                styles={{
                    control: (base, state) => ({
                        ...base,
                        background: "#374151",
                        color: "#9ca3af",
                        border: state.isFocused
                            ? "2px solid #3f83f8"
                            : lendersData.firstEvent
                                ? "2px solid #4B5563"
                                : !lendersData.selectedLenders.length
                                    ? "2px solid #f05252"
                                    : "2px solid #0e9f6e",
                        boxShadow: 'none',
                        padding: "5px",
                        borderRadius: "8px",
                        ":hover": {
                            outline: "none",
                            transform: state.isFocused ? "none" : "",
                            border: state.isFocused
                                ? "2px solid #3f83f8"
                                : lendersData.firstEvent
                                    ? "2px solid #4B5563"
                                    : !lendersData.selectedLenders.length
                                        ? "2px solid #f05252"
                                        : "2px solid #0e9f6e",
                            boxShadow: 'none'

                        },
                    }),
                    input: (base) => ({
                        ...base,
                        height: '50px',
                        fontSize: '16px',
                        '@media only screen and (min-width: 640px)': {
                            fontSize: "18px",
                        }
                    }),
                    menu: (base) => ({
                        ...base,
                        fontSize: '16px',
                        '@media (min-width: 640px)': {
                            fontSize: "18px",
                        }
                    }),
                    multiValue: (base) => ({
                        ...base,
                        background: "#1F2937",
                        color: "#fff",
                        padding: "4px 6px",
                        borderRadius: "20px"
                    }),
                    multiValueRemove: (base) => ({
                        ...base,
                        background: "#374151",
                        height: '20px',
                        width: '20px',
                        borderRadius: '50%',
                        margin: "auto 5px",
                        padding: 0,
                        display: 'grid',
                        placeItems: 'center'
                    }),
                    multiValueLabel: (base) => ({
                        ...base,
                        color: "#fff",
                        fontSize: '16px',
                        '@media (min-width: 640px)': {
                            fontSize: "18px",
                        }

                    }),
                    placeholder: (base) => ({
                        ...base,
                        marginLeft: "5px",
                        fontSize: '16px',
                        '@media (min-width: 640px)': {
                            fontSize: "18px",
                        }
                    }),
                }}
                formatCreateLabel={(val) => (
                    <span>Create lender &ldquo;{val}&rdquo;</span>
                )}
                value={lendersData.selectedLenders.map((lender) => ({
                    label: lender,
                    value: lender,
                }))}
                onChange={(values) => handleChange(values.map(({value}) => value))}
                isMulti
                options={LENDERS.map((lender) => ({value: lender, label: lender}))}
            />
        </div>
    );
};

export default Lenders;
