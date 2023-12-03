import { Brands } from "./constants";

export const TITLES = [
  (name?: string) => "Your income",
  (name?: string) => "Your Lenders",
  (name?: string) => "Your PPI refund(s)",
  (name?: string) => `Great News, ${name}!`,
  (name?: string) => "Confirm your identity",
  (name?: string) => "Your signature",
  (name?: string) => "Summary",
  (name?: string, brand?: Brands) =>
    brand === Brands.ACG ? (
      <span className="text-center block">Thank you, {name}</span>
    ) : (
      <span className="text-center block">Thank you! 🎉</span>
    ),
  (name?: string) => "Apologies, we are unable to proceed",
];

export const SUB_TITLES = (
  step: any,
  onClick: any,
  name: string,
  brand?: Brands
) => {
  const subtitles = [
    "Tell us about your income when you received your PPI refund",
    "We now need to know which lenders you received a PPI refund from",
    "Enter the year, total amount received, and tax deduction for each lender selected.",
    <span key="contact-page">
      You qualify for a tax refund! We just need a few more details to complete
      your claim
    </span>,
    <span key="insurance">
      Your National Insurance (NI) number is required for HMRC to verify your
      identity
    </span>,
    <span key="tos">
      Your signature will be applied to an{" "}
      <span
        className="hover:underline font-bold cursor-pointer"
        onClick={() => onClick("R40M2022.pdf")}
      >
        R40
      </span>{" "}
      and{" "}
      <span
        className="hover:underline font-bold cursor-pointer"
        onClick={() => onClick("authorise_agent_64-8.pdf")}
      >
        64-8
      </span>{" "}
      form and used to submit your claim to HMRC.
    </span>,
    "Please carefully review the details you've entered below and grant your consent. This information will be utilised to process and submit your claim to HMRC",
    brand === Brands.ACG ? (
      <span key="what-happens-next" className="block text-center">
        Your claim has now been passed to the specialists at &lsquo;
        <strong>ClaimingMadeEasy</strong>&rsquo; for processing!
        <br />
        <strong>What happens next?</strong> ClaimingMadeEasy will be in touch
        with updates on your claim as soon as we hear anything. All you have to
        do is sit back, relax and wait until then!
        <br />
        You can download a copy of your signed &lsquo;
        <strong>ClaimingMadeEasy</strong>&rsquo; paperwork by clicking the
        button below.
      </span>
    ) : (
      <span className="block text-center">
        What happens next? We&apos;ll be in touch with updates on your claim as
        soon as we hear anything. All you have to do is sit back, relax and wait
        until then!
      </span>
    ),
    "Due to the Pandemic, the government asked the workforce to work from home (WFH) whenever possible. All UK taxpayers may be eligible to claim the full £312 WFH allowance since 6 April 2020, provided they have worked a minimum of one day from home (per year)",
  ];
  return <>{subtitles[step]}</>;
};

export const CONFIRMS = [
  "I understand that the information I have provided will be shared with HMRC and confirm that this is true and accurate",
  "I have read the tax claim documents, agree to the terms of service and understand that the information I have provided and my signature will be used to populate a claim form(s) to be sent to HMRC",
  "I understand that the tax agent as named in the terms of service will be assigned as my nominee to enable them to submit tax refund claims to HMRC on my behalf and re-claim any overpaid tax",
];

export const ERRORS = [
  "Even a single online / zoom meeting entitles you to claim the full allowance",
  "Each household member can make a claim",
  "No receipts are required",
  "Includes house shares",
];

export const SIDE_INFO = [
  "Your Income",
  "Your Lenders",
  "Your PPI Refunds",
  "Your Contact",
  "Your (NI) number",
  "Your Signature",
  "Thank you",
];

export const NEXT_BUTTON_TEXTS = [
  "Continue",
  "Continue",
  "Check my eligibility",
  "Continue",
  "Continue",
  "Continue",
  "Next",
];

export const NEXT_BUTTON_TIMERS = [
  // "60 seconds remaining...",
  "54 seconds remaining...",
  "45 seconds remaining...",
  "36 seconds remaining...",
  "27 seconds remaining...",
  "18 seconds remaining...",
  "9 seconds remaining...",
  "0 seconds remaining...",
];
export const PERCENTS = [ 10, 25, 40, 55, 70, 85, 100];

export const NEXT_BUTTON_HELPERS = (step: any, onClick: any) => {
  const nextButtonHelpers = ["", "", "", "", "", "", ""];
  return nextButtonHelpers[step];
};
