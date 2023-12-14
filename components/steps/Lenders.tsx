import React from "react";
import CreatableSelect from "react-select/creatable";
import { useSystemValues } from "@/contexts/ValueContext";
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
  const { lendersData, setLendersData, refunds, setRefunds } =
    useSystemValues();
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

    setRefunds({ ...refunds });
  };
  return (
    <div>
      <p
        className={`mt-8 mb-4 text-lg font-bold text-gray-900 dark:text-white ${
          !lendersData.firstEvent && !lendersData.selectedLenders.length
            ? "error"
            : ""
        }`}
      >
        {" "}
        Select Lenders
      </p>
      <CreatableSelect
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
            padding: "15px 5px",
            borderRadius: "8px",
            ":hover": {
              outline: "none",
              transform: state.isFocused ? "none" : "",
              border: state.isFocused
                  ? "2px solid #3f83f8"
                  :lendersData.firstEvent
                  ? "2px solid #4B5563"
                  : !lendersData.selectedLenders.length
                      ? "2px solid #f05252"
                      : "2px solid #0e9f6e",
                boxShadow: 'none'

            },
            // ":focus": {
            //   outline: "none",
            //   border: "none",
            //   boxShadow: 'none'
            // }
          }),
          multiValue: (base) => ({
            ...base,
            background: "#1F2937",
            color: "#fff",
            padding: "4px",
            marginTop: "2px",
            marginBottom: "2px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "#fff",
          }),
          placeholder: (base) => ({
            ...base,
            marginLeft: "5px",
          }),
        }}
        formatCreateLabel={(val) => (
          <span>Create lender &ldquo;{val}&rdquo;</span>
        )}
        value={lendersData.selectedLenders.map((lender) => ({
          label: lender,
          value: lender,
        }))}
        onChange={(values) => handleChange(values.map(({ value }) => value))}
        isMulti
        options={LENDERS.map((lender) => ({ value: lender, label: lender }))}
      />
    </div>
  );
};

export default Lenders;
