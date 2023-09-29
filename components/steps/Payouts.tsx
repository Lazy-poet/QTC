import { useSystemValues } from "@/contexts/ValueContext";
import { ChangeEvent, useState } from "react";
import CustomCurrencyField from "../CustomCurrencyField";

const Payouts = () => {
  const { firstEvents, setFirstEvents, amount, setClaimValue, setAmount } =
    useSystemValues();

  const [inputFocused, setInputFocused] = useState(false);

  const calculateClaimFromAmount = (value: string) => {
    value = value.replace(/,/g, "");
    const claim = Math.round(Number(value) * 0.112);
    setClaimValue(claim);
  };

  return (
    <div className="grid gap-5 mt-6 mb-5 sm:grid-cols-2">
      <CustomCurrencyField
        value={amount}
        id="grand-total"
        label="How much PPI did you get back?"
        errorClass={`${
          Number(amount?.replace(/,/g, "")) >= 10
            ? "success"
            : firstEvents.amount || inputFocused
            ? ""
            : "error"
        }`}
        helperText={
          !firstEvents.amount &&
          !inputFocused &&
          (!amount || Number(amount?.replace(/,/g, "")) < 10)
            ? "Please enter at least 2 characters"
            : "This can be an estimate"
        }
        helperClass={`${
          Number(amount?.replace(/,/g, "")) >= 10 ||
          firstEvents.amount ||
          inputFocused
            ? ""
            : "error"
        }`}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setFirstEvents({ ...firstEvents, amount: false });
          setAmount(e.target.value);
          calculateClaimFromAmount(e.target.value);
        }}
        onBlur={() => setInputFocused(false)}
        onFocus={() => setInputFocused(true)}
      />
    </div>
  );
};

export default Payouts;
