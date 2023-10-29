export const PERCENTS = [9, 18, 54, 72, 83, 91, 100];

export const TITLES = [
  (name?: string) => "Your income",
  (name?: string) => "Your PPI refund(s)",
  (name?: string) => `Great News, ${name}!`,
  (name?: string) => "Your signature",
  (name?: string) => "Confirm your identity",
  (name?: string) => "Your PPI refund(s)",
  (name?: string) => <span className="text-center block">Thank you!</span>,
  (name?: string) => "Apologies, we are unable to proceed",
];

export const SUB_TITLES = (step: any, onClick: any, name: string) => {
  const subtitles = [
    "Help us understand your financial situation when you received your PPI payout",
    "Enter the total amount of your PPI payout(s)",
    <span key="contact-page">
      Congratulations, You qualify for a tax refund! But if you want to claim
      it, you must provide a few more details
    </span>,
    <span key="tos">
      Your signature grants us authority to act on your behalf.{" "}
      <strong>
        Our authority will be removed once your claim is concluded
      </strong>
    </span>,
    <span key="insurance">
      Your National Insurance (NI) number is essential for HMRC to identify your
      tax account and issue your refund
    </span>,
    "How much PPI did you receive in the last four tax years?",
    <span key="what-happens-next" className="block text-center">
      <strong>What happens next?</strong> We&apos;ll be in touch with updates on
      your claim as soon as we hear anything. All you have to do is sit back,
      relax and wait until then!
    </span>,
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
  "Your PPI Payouts",
  "Your Contact",
  "Your Signature",
  "Your (NI) number",
  "Your PPI Refunds",
  "Thank you",
];

export const NEXT_BUTTON_TEXTS = [
  "Continue",
  "Check my eligibility",
  "Continue",
  "Continue",
  "Continue",
  "Complete my claim",
];

export const NEXT_BUTTON_TIMERS = [
  "55 seconds remaining...",
  "30 seconds remaining...",
  "25 seconds remaining...",
  "15 seconds remaining...",
  "10 seconds remaining...",
  "0 seconds remaining...",
];

export const NEXT_BUTTON_HELPERS = (step: any, onClick: any) => {
  const nextButtonHelpers = ["", "", "", "", "", "", ""];
  return nextButtonHelpers[step];
};
