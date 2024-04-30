import React, { useState } from "react";

type Props = {
  title: string;
  body: string;
  open: boolean;
  onClick: () => void;
  index: number;
};

export const Accordion = ({ title, body, open, onClick, index }: Props) => {
  return (
    <>
      <h2 id={`accordion-flush-heading-${index}`} onClick={onClick}>
        <button
          type="button"
          className={`flex justify-between items-center py-5 w-full font-medium text-left text-gray-${
            open ? "900" : "500"
          } bg-white border-b border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-${
            open ? "white" : "gray-400"
          }`}
          data-accordion-target={`accordion-flush-body-${index}`}
          aria-expanded="true"
          aria-controls={`accordion-flush-body-${index}`}
        >
          <span>{title}</span>
          <svg
            data-accordion-icon=""
            className={`w-6 h-6 rotate-${open ? "180" : 0} shrink-0`}
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            ></path>
          </svg>
        </button>
      </h2>
      <div
        id={`accordion-flush-body-${index}`}
        className={open ? "" : "hidden"}
        aria-labelledby={`accordion-flush-heading-${index}`}
      >
        <div className="py-5 border-b border-gray-200 dark:border-gray-700">
          <p className="mb-2 text-gray-500 dark:text-gray-400">{body}</p>
        </div>
      </div>
    </>
  );
};
const questions = [
  {
    title: "Why can I claim a tax refund on my PPI payout?",
    body: "You can claim a tax refund on your PPI payout because the interest paid on the compensation by the lender is subject to income tax. As a result, you are entitled to a tax refund on the interest paid, which is calculated based on the statutory interest rate set by HMRC.",
  },
  {
    title: "How do I claim my tax refund on my PPI payout?",
    body: "To claim your tax refund on your PPI payout, you can complete our online form. Our team of experts will handle the entire process, from gathering the necessary information to submitting your claim to HMRC.",
  },
  {
    title: "Who is eligible to claim a tax refund on their PPI payout?",
    body: "If you have received a PPI payout within the last five years, you may be eligible to claim a tax refund on the interest paid. However, the specific eligibility criteria can vary based on your individual circumstances. To find out if you are eligible, you can complete our online form or consult with a tax professional.",
  },
  {
    title: "How much money could I be entitled to?",
    body: "The amount you could be owed varies based on a number of factors, including the size of your PPI payout and the amount of statutory interest paid. In some cases, customers have been able to claim back thousands of pounds.",
  },
  {
    title: "Is the process of claiming a tax refund complicated?",
    body: "Not at all! We make the process as simple and hassle-free as possible. All you need to do is complete our online form, and our team of experts will handle the rest.",
  },
  {
    title: "How long does the process of claiming a tax refund take?",
    body: "The amount of time it takes to receive your tax refund can vary, but in most cases, you should expect to receive your refund within a few weeks of submitting your claim to HMRC.",
  },
];
const Faq = () => {
  const [open, setOpen] = useState<number>(0);
  return (
    <section className="bg-white dark:bg-gray-900 relative z-20">
      <div className="py-8 px-4 mx-auto max-w-screen-xl sm:py-16 lg:px-6 ">
        <h2 className="mb-6 lg:mb-8 text-4xl tracking-tight font-extrabold text-center text-gray-900 dark:text-white">
          Frequently asked questions
        </h2>
        <div className="mx-auto max-w-screen-md">
          <div
            id="accordion-flush"
            data-accordion="collapse"
            data-active-classes="bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
            data-inactive-classes="text-gray-500 dark:text-gray-400"
          >
            {questions.map(({ title, body }, index) => (
              <Accordion
                title={title}
                body={body}
                open={open === index}
                onClick={() => setOpen(open === index ? -1 : index)}
                key={index}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
