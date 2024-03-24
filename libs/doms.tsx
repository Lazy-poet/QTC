import {useSystemValues} from "@/contexts/ValueContext";

export const TITLES = [
    (_?: string) => "Your income",
    (_?: string) => "Your lenders",
    (_?: string) => "Your PPI refund(s)",
    (name?: string) => `Great News${name && name?.length > 1 ? ", " + name : ''}!`,
    (name?: string) => `Great News${name && name?.length > 1 ? ", " + name : ''}!`,
    (name?: string) => `Great News${name && name?.length > 1 ? ", " + name : ''}!`,
    (name?: string) => `Great News${name && name?.length > 1 ? ", " + name : ''}!`,
    (name?: string) => `Great News${name && name?.length > 1 ? ", " + name : ''}!`,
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
    const {refunds} = useSystemValues();
    let GBP = new Intl.NumberFormat('en-GB', {
        currency: 'GBP'
    });
    const deduction_value = GBP.format(Math.round(
        Object.keys(refunds).reduce((total, item) => {
            return (total + (0.52 * +refunds[item].reduce((totalDeduction, refund) => totalDeduction + +refund.tax_deduction.replace(/,/g, ""), 0)));
        }, 0)
    ));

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

             We have received your claim information and will start processing it soon.
      </span>

            <div
                className=" bg-[#FFEC51] p-[30px] text-gray-900 text-center w-full sm:w-[350px] max-w-[calc(100vw-40px)] my-10 relative sm:ml-[30px]">
                <div
                    className="absolute left-[60px] -bottom-[14px] sm:left-0 sm:-translate-x-full sm:top-1/2 sm:-translate-y-1/2 h-0 w-0 border-t-[#FFEC51] border-x-transparent border-b-transparent sm:border-y-transparent  sm:border-r-[#FFEC51] sm:border-l-transparent border-x-[15px] border-b-0 border-t-[15px] sm:border-y-[30px] sm:border-l-0 sm:border-r-[30px]"/>
                <p className="text-base py-1 ">Your refund could be</p>
                <h2 className="text-[40px] leading-10 font-semibold py-2.5 ">
                    <span className="text-2xl -mt-2">£</span>
                    {deduction_value}
                </h2>
            </div>
            <h2 className="block my-4 text-4xl text-gray-900 dark:text-white">
                <strong>What happens next?</strong>
            </h2>
            <p className={"text-base sm:text-lg"}>
                You will receive further updates about your claim through the contact details you have shared with us.
                All you have to do is sit back, relax, and wait until then.
            </p>
            <p className={"text-base sm:text-lg mt-2"}>
                You can also download and save a copy of our Terms of Engagement by clicking on the button below.
            </p>
            <div
                className="flex items-start my-2.5 bg-gray-50 dark:bg-gray-600 rounded-xl p-5 w-fit mt-10 mb-8 md:mb-20">
                <div className="me-2">

               <span className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white pb-2 pr-2">
                  <svg fill="none" aria-hidden="true" className="w-5 h-5 flex-shrink-0" viewBox="0 0 20 21">
                     <g clipPath="url(#clip0_3173_1381)">
                        <path fill="#E2E5E7"
                              d="M5.024.5c-.688 0-1.25.563-1.25 1.25v17.5c0 .688.562 1.25 1.25 1.25h12.5c.687 0 1.25-.563 1.25-1.25V5.5l-5-5h-8.75z"/>
                        <path fill="#B0B7BD" d="M15.024 5.5h3.75l-5-5v3.75c0 .688.562 1.25 1.25 1.25z"/>
                        <path fill="#CAD1D8" d="M18.774 9.25l-3.75-3.75h3.75v3.75z"/>
                        <path fill="#F15642"
                              d="M16.274 16.75a.627.627 0 01-.625.625H1.899a.627.627 0 01-.625-.625V10.5c0-.344.281-.625.625-.625h13.75c.344 0 .625.281.625.625v6.25z"/>
                        <path fill="#fff"
                              d="M3.998 12.342c0-.165.13-.345.34-.345h1.154c.65 0 1.235.435 1.235 1.269 0 .79-.585 1.23-1.235 1.23h-.834v.66c0 .22-.14.344-.32.344a.337.337 0 01-.34-.344v-2.814zm.66.284v1.245h.834c.335 0 .6-.295.6-.605 0-.35-.265-.64-.6-.64h-.834zM7.706 15.5c-.165 0-.345-.09-.345-.31v-2.838c0-.18.18-.31.345-.31H8.85c2.284 0 2.234 3.458.045 3.458h-1.19zm.315-2.848v2.239h.83c1.349 0 1.409-2.24 0-2.24h-.83zM11.894 13.486h1.274c.18 0 .36.18.36.355 0 .165-.18.3-.36.3h-1.274v1.049c0 .175-.124.31-.3.31-.22 0-.354-.135-.354-.31v-2.839c0-.18.135-.31.355-.31h1.754c.22 0 .35.13.35.31 0 .16-.13.34-.35.34h-1.455v.795z"/>
                        <path fill="#CAD1D8"
                              d="M15.649 17.375H3.774V18h11.875a.627.627 0 00.625-.625v-.625a.627.627 0 01-.625.625z"/>
                     </g>
                     <defs>
                        <clipPath id="clip0_3173_1381">
                           <path fill="#fff" d="M0 0h20v20H0z" transform="translate(0 .5)"/>
                        </clipPath>
                     </defs>
                  </svg>
                  Terms of Engagement
               </span>
                    <span className="flex text-xs font-normal text-gray-500 dark:text-gray-400 gap-2">
                  2 Pages
                  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="self-center" width="3"
                       height="4" viewBox="0 0 3 4" fill="none">
                     <circle cx="1.5" cy="2" r="1.5" fill="#6B7280"/>
                  </svg>
                  89 KB
                  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="self-center" width="3"
                       height="4" viewBox="0 0 3 4" fill="none">
                     <circle cx="1.5" cy="2" r="1.5" fill="#6B7280"/>
                  </svg>
                  PDF
               </span>
                </div>
                <div className="inline-flex self-center items-center">
                    <a
                        href="/Terms%20of%20Engagement.pdf"
                        download={"Terms of Engagement.pdf"}
                        className="inline-flex self-center items-center p-2 text-sm font-medium text-center text-gray-900 bg-gray-50 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none dark:text-white focus:ring-gray-50 dark:bg-gray-600 dark:hover:bg-gray-500 dark:focus:ring-gray-600"
                    >
                        <svg
                            className="w-4 h-4 text-gray-900 dark:text-white"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                d="M14.707 7.793a1 1 0 0 0-1.414 0L11 10.086V1.5a1 1 0 0 0-2 0v8.586L6.707 7.793a1 1 0 1 0-1.414 1.414l4 4a1 1 0 0 0 1.416 0l4-4a1 1 0 0 0-.002-1.414Z"/>
                            <path
                                d="M18 12h-2.55l-2.975 2.975a3.5 3.5 0 0 1-4.95 0L4.55 12H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2Zm-3 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/>
                        </svg>
                    </a>
                </div>
            </div>
        </>
    );
};
export const SUB_TITLES = (
    step: any,
    onClick: any,
) => {
    const subtitles = [
        "Tell us about your income when you received your PPI refund(s)",
        "Tell us who issued your PPI refund(s)",
        "Select the year, and input the total amount received and tax deduction for each lender",
        <span key="contact-page">
      You qualify for our service. To initiate your claim, please provide your details below
    </span>,

        <span key="name-page">
      You qualify for our service. To initiate your claim, please provide your details below
    </span>,
        <span key="dob-page">
      You qualify for our service. To initiate your claim, please provide your details below
    </span>,
        <span key="email-page">
      You qualify for our service. To initiate your claim, please provide your details below
    </span>,
        <span key="phone-page">
      You qualify for our service. To initiate your claim, please provide your details below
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
                onClick={() => onClick("R40M2022.pdf")}
            >
        R40
      </span>{" "}
            and{" "}
            <span
                className="underline font-bold cursor-pointer"
                onClick={() => onClick("authorise_agent_64-8.pdf")}
            >
        64-8
      </span>{" "}
            form and used to submit your claim to HMRC.
    </span>,
        <div key="what-happens-next" className="block">
            <ALL_DONE/>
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
