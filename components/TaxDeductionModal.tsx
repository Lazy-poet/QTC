import React, { useEffect, useState } from "react";
import ReactPortal from "./Portal";
import Utils from "@/libs/utils";

type Props = {
  show: boolean;
  onClose: () => void;
};

const TaxDeductionModal = (props: Props) => {
  useEffect(() => {
    props.show ? Utils.disableScroll() : Utils.enableScroll();
  }, [props.show]);
  return (
    <ReactPortal>
      <div
        id="popup-modal"
        tabIndex={-1}
        className={`${
          props.show ? "flex" : "hidden"
        } overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-screen max-h-full`}
      >
        <div className="bg-gray-900/50 dark:bg-gray-900/80 fixed inset-0 h-screen w-screen fixed top-0 left-0 backdrop-blur" />
        <div className="relative w-full max-w-3xl max-h-full">
          <div className="relative w-full bg-white md:rounded shadow dark:bg-gray-700 p-2.5 md:p-12">
            <button
              type="button"
              className="absolute top-3 right-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
              data-modal-hide="popup-modal"
              onClick={props.onClose}
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
            <div className="p-5">
              <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white mb-8">
                Tax deductions
              </h3>
              <p className="leading-relaxed text-gray-500 dark:text-gray-400">
                Please note that the tax deduction from your compensation
                payment relates solely to the statutory interest component, and
                not the entirety of the sum. Therefore, a standardised 20%
                calculation from the overall amount is not applicable in this
                context.
                <br />
                <br />
                The estimated figure provided herein has been computed based on
                our internal analysis of lender calculations and is only
                intended to serve as a reference for your review.
                <br />
                <br />
                Should you wish to determine the specifics of the tax deductions
                related to your compensation, we strongly advise referring to
                the Offer Letter you received from your bank or lender during
                the claim process. Within that document, you will find a section
                that outlines the awarded amounts and provides specific
                information regarding tax deductions. If you no longer have
                access to your &lsquo;Offer Letter&rsquo;, we encourage you to
                reach out to your bank or lender directly to request this
                information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ReactPortal>
  );
};

export default TaxDeductionModal;
