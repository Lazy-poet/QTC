import {useSystemValues} from "./contexts/SharedContext";
import Callout from "@qtc-repo/ui/components/Callout/Callout";
import PdfDownload from "@qtc-repo/ui/components/PdfDownload/PdfDownload";
import {PDFTYPE} from "./constants";

export const TITLES = [
  (_?: string) => "Your income",
  (_?: string) => "Your lenders",
  (_?: string) => "Your PPI refund(s)",
  (name?: string) =>
    `Great News${name && name?.length > 1 ? ", " + name : ""}!`,
  (name?: string) =>
    `Great News${name && name?.length > 1 ? ", " + name : ""}!`,
  (name?: string) =>
    `Great News${name && name?.length > 1 ? ", " + name : ""}!`,
  (name?: string) =>
    `Great News${name && name?.length > 1 ? ", " + name : ""}!`,
  (name?: string) =>
    `Great News${name && name?.length > 1 ? ", " + name : ""}!`,
  (_?: string) => "Home Address",
  (_?: string) => "Confirm your identity",
  (_?: string) => "Summary",
  (_?: string) => "Your signature",
  (name?: string) => (
    <span className="block leading-10">Thank you, {name}!</span>
  ),
  (_?: string) => "Apologies, we are unable to proceed",
];

const ALL_DONE = () => {
  const { refunds } = useSystemValues();
  let GBP = new Intl.NumberFormat("en-GB", {
    currency: "GBP",
  });
  const deduction_value = GBP.format(
    Math.round(
      Object.keys(refunds).reduce((total, item) => {
        return (
          total +
          0.52 *
            +refunds[item].reduce(
              (totalDeduction, refund) =>
                totalDeduction + +refund.tax_deduction.replace(/,/g, ""),
              0
            )
        );
      }, 0)
    )
  );

  return (
    <>
      <span className="block text-lg sm:text-xl text-green-500 mt-5">
        <span className="mr-3 inline-flex items-center justify-center w-6 h-6 p-1 rounded-full bg-green-600">
          <svg
            className="w-3.5 h-3.5 text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 16 12"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5.917 5.724 10.5 15 1.5"
            />
          </svg>
        </span>
        We have received your claim information and will start processing it
        soon.
      </span>

      <Callout content={<>
        <p className="text-base py-1 ">Your refund could be</p>
        <h2 className="text-[40px] leading-10 font-semibold py-2.5 ">
          <span className="text-2xl -mt-2">£</span>
          {deduction_value}
        </h2>
      </>}/>
      <h2 className="block my-4 text-4xl text-gray-900 dark:text-white">
        <strong>What happens next?</strong>
      </h2>
      <p className={"text-base sm:text-lg"}>
        You will receive further updates about your claim through the contact
        details you have shared with us. All you have to do is sit back, relax,
        and wait until then.
      </p>
      <PdfDownload filename={'Terms of Engagement'} href={"/Terms%20of%20Engagement.pdf"} pages={2} size={'89 KB'} />
    </>
  );
};
export const SUB_TITLES = (step: any, onClick: any) => {
  const subtitles = [
    "Tell us about your income when you received your PPI refund(s)",
    "Tell us who issued your PPI refund(s)",
    "Select the year, and input the total amount received and tax deduction for each lender",
    <span key="contact-page">
      <span className={'highlight text-gray-50 dark:text-indigo-300 '}>  You're eligible</span>. Start your claim by providing your details below
    </span>,

    <span key="name-page">
      You qualify for our service. To initiate your claim, please provide your
      details below
    </span>,
    <span key="dob-page">
      You qualify for our service. To initiate your claim, please provide your
      details below
    </span>,
    <span key="email-page">
      You qualify for our service. To initiate your claim, please provide your
      details below
    </span>,
    <span key="phone-page">
      You qualify for our service. To initiate your claim, please provide your
      details below
    </span>,
    "Please enter your current address",
    <span key="insurance">
      Your National Insurance (NI) number is required for HMRC to verify your
      identity
    </span>,
    "Please review the details you have entered below and provide your consent. This information will be used to submit your claim to HMRC",
    <span key="tos">
      Your signature will be applied to an{" "}
      <span
        className="underline font-bold cursor-pointer"
        onClick={() => onClick(PDFTYPE.R40)}
      >
        R40
      </span>{" "}
      and{" "}
      <span
        className="underline font-bold cursor-pointer"
        onClick={() => onClick(PDFTYPE.AUTHORIZE_AGENT_648)}
      >
        64-8
      </span>{" "}
      form and used to submit your claim to HMRC.
    </span>,
    <div key="what-happens-next" className="block">
      <ALL_DONE />
    </div>,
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
  "Continue",
  "Continue",
  "Continue",
  "Continue",
  "Continue",
  "Continue",
  "Continue",
  "Continue",
  "Continue",
  "Submit",
];

export const QTC_NEXT_BUTTON_TIMERS = [
  "52 seconds remaining...",
  "47 seconds remaining...",
  "34 seconds remaining...",
  "",
  "30 seconds remaining...",
  "26 seconds remaining...",
  "22 seconds remaining...",
  "17 seconds remaining...",
  "13 seconds remaining...",
  "8 seconds remaining...",
  "4 seconds remaining...",
  "0 seconds remaining...",
];
export const QTC_PERCENTS = [14, 21, 43, "", 50, 57, 64, 71, 79, 86, 93, 100];

export const ACG_NEXT_BUTTON_TIMERS = [
  "48 seconds remaining...",
  "40 seconds remaining...",
  "36 seconds remaining...",
  "24 seconds remaining...",
  "",
  "",
  "",
  "",
  "12 seconds remaining...",
  "8 seconds remaining...",
  "4 seconds remaining...",
  "0 seconds remaining...",
];
export const ACG_PERCENTS = [20, 33, 40, 60, "", "", "", "", 80, 87, 93, 100];

export const NEXT_BUTTON_HELPERS = (step: any, _onClick: any) => {
  const nextButtonHelpers = ["", "", "", "", "", "", ""];
  return nextButtonHelpers[step];
};
