import React, {useEffect} from "react";
import ReactPortal from "./Portal";
import Utils from "@qtc-repo/common/utils";
import {useSystemValues} from "@/contexts/ValueContext";

type Props = {
    show: boolean;
    onClose: () => void;
};

const TaxDeductionModal = (props: Props) => {
    const {showBackdrop} = useSystemValues()
    useEffect(() => {
        if (showBackdrop) return
        props.show ? Utils.disableScroll() : Utils.enableScroll();
    }, [props.show]);
    return (
        <ReactPortal>
            <div
                id="popup-modal"
                tabIndex={-1}
                className={`${
                    props.show ? "flex" : "hidden"
                } overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full`}
            >
                <div
                    className="bg-gray-900/50 dark:bg-gray-900/80 fixed inset-0 h-screen w-screen top-0 left-0 backdrop-blur"/>
                <div className="relative w-full max-w-2xl p-4 max-h-full">
                    <div className="relative w-full bg-white rounded-lg shadow dark:bg-gray-700">
                        <div
                            className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Tax deductions
                            </h3>
                            <button type="button"
                                    className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                                    data-modal-hide="default-modal"
                                    onClick={props.onClose}>
                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                     fill="none" viewBox="0 0 14 14">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
                                          strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                                </svg>
                                <span className="sr-only">Close modal</span>
                            </button>
                        </div>
                        <div className="p-4 md:p-5 space-y-4">
                            <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                                Please be aware that the tax deduction applied to your compensation payment pertains
                                exclusively to the statutory interest component and not the entire sum. Therefore, a
                                standardised 20% calculation from the overall amount is not applicable in this context.
                                <br/>
                                <br/>
                                The estimated figure has been derived from our internal analysis of lender calculations.
                                Its sole purpose is to serve as a helpful reference assisting you in accurately
                                determining the correct figure within your offer letter.

                                <br/>
                                <br/>
                                To obtain specific information about the tax deductions associated with your
                                compensation, you must consult the Offer Letter you received from your bank or lender
                                during the claim process. This document includes a section outlining the awarded amounts
                                and provides specific details about tax deductions. If you no longer have access to your
                                ‘Offer Letter’, you must contact your bank or lender directly to request this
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
