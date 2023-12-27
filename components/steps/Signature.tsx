import {useEffect, useRef, useState} from "react";
import SignatureCanvas from "react-signature-canvas";
import {THEME, useThemeContext} from "@/contexts/ThemeContext";
import {useSystemValues} from "@/contexts/ValueContext";
import InputHelper from "../InputHelper";

const Signature = () => {
    const canvasRef = useRef<SignatureCanvas>(null);
    const [checkboxes, setCheckboxes] = useState({
        terms: false,
        privacy: false,
        consent: false
    });
    const {theme} = useThemeContext();

    const {
        userData,
        firstEvents,
        handleFormChange,
        openPdf,
        setSignatureTermsChecked,
    } = useSystemValues();

    useEffect(() => {
        setSignatureTermsChecked(checkboxes.terms && checkboxes.consent);
    }, [checkboxes]);
    const clear = () => {
        if (!userData.signatureData) return;
        // @ts-ignore
        canvasRef.current.clear();
        handleFormChange("signatureData", "");
    };

    const trim = async () => {
        let data_url = canvasRef.current!.toDataURL("image/png");
        if (theme === THEME.DARK) {
            data_url = await convertToGrayScaleOrBlack(data_url, "black");
        }
        handleFormChange("signatureData", data_url);
    };
    const convertToGrayScaleOrBlack = async (
        dataUrl: string,
        convertTo: "gray" | "black"
    ): Promise<string> => {
        const img = new Image();
        img.src = dataUrl;
        return new Promise((resolve) => {
            img.onload = () => {
                const canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;

                const ctx = canvas.getContext("2d");
                ctx!.filter =
                    convertTo === "gray"
                        ? "grayscale(100%) contrast(0%) brightness(100%)"
                        : "grayscale(100%) invert(100%) brightness(0%)";
                ctx!.drawImage(img, 0, 0);
                const url = canvas.toDataURL("image/png");
                resolve(url);
            };
        });
    };
    useEffect(() => {
        const signatureData = userData.signatureData;
        if (signatureData) {
            (async () => {
                const dataUrl =
                    theme === THEME.DARK
                        ? await convertToGrayScaleOrBlack(signatureData, "gray")
                        : signatureData;
                // @ts-ignore
                canvasRef.current.fromDataURL(dataUrl);
            })();
        }
    }, []);

    return (
        <div className="mt-6">
            <div
                className={`form-group mt-6 ${
                    firstEvents.signatureData
                        ? ""
                        : userData.signatureData
                            ? "success"
                            : "error"
                }`}
            >
                <label
                    htmlFor="first-name"
                    className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                    Please draw your signature below
                </label>

                <div
                    className="w-full border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
                    <div
                        className={` rounded-t-lg   ${
                            firstEvents.signatureData || userData.signatureData
                                ? "bg-[#F9FAFB] dark:bg-gray-800"
                                : "border-2 border-red-600 bg-red-50 dark:bg-[#374151]"
                        } relative`}
                    >
                        <div
                            className={`absolute bottom-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-[1px] rounded-lg ${
                                firstEvents.signatureData || userData.signatureData
                                    ? "bg-gray-700 dark:bg-gray-400"
                                    : "bg-red-600"
                            } pointer-events-none`}
                        />
                        <SignatureCanvas
                            ref={canvasRef}
                            canvasProps={{
                                className: "w-full h-[200px] md:h-[220px]",
                            }}
                            clearOnResize={false}
                            penColor={theme === THEME.DARK ? "gray" : "black"}
                            onEnd={() => trim()}
                        />
                    </div>

                    <div className="flex gap-2 items-center justify-between px-3 py-2 border-t dark:border-gray-600">
                        <p className="text-gray-900 dark:text-gray-400 truncate">
                            <strong>Name:</strong> {userData.firstName} {userData.lastName}
                        </p>
                        <button
                            onClick={() => clear()}
                            className="inline-flex items-center gap-2 py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 darkring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 "
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-backspace"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                strokeWidth="1"
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                <path
                                    d="M20 6a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-11l-5 -5a1.5 1.5 0 0 1 0 -2l5 -5z"></path>
                                <path d="M12 10l4 4m0 -4l-4 4"></path>
                            </svg>
                            CLEAR
                        </button>
                    </div>
                </div>
                {firstEvents.signatureData || userData.signatureData ? (
                    <InputHelper
                        text='Please ensure your signature is accurate. You can start again by pressing "Clear"'/>
                ) : (
                    <InputHelper text="Please sign in the box above" error/>
                )}
            </div>
            {/* <div className="p-5 my-5 border-gray-300 bg-gray-50 dark:border-gray-500 dark:bg-gray-800 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          What are you signing;
        </h2>
        <ul className="space-y-5 list-disc list-inside text-gray-500 dark:text-gray-400">
          <li>
            <span className="inline font-semibold">
              <span
                className="hover:underline cursor-pointer"
                onClick={() => openPdf("authorise_agent_64-8.pdf")}
              >
                64-8
              </span>{" "}
              Authorising Agent Form:{" "}
            </span>
            Appoints us as your Tax Agent and allows HMRC to discuss and
            disclose information with us relating to your tax claim and records
          </li>
          <li>
            <span className="inline font-semibold">
              {" "}
              <span
                className="hover:underline cursor-pointer"
                onClick={() => openPdf("R40M2022.pdf")}
              >
                R40
              </span>{" "}
              Claim for repayment of tax deducted from PPI:{" "}
            </span>
            This is the claim form we will be submitting on your behalf and
            includes our appointment as your nominee
          </li>
        </ul>
      </div> */}

            {/* <div className="flex items-center">
        <input
          id="terms-checkbox"
          type="checkbox"
          value=""
          checked={checkboxes.terms}
          className={`w-4 h-4 text-blue-600 bg-gray-100 ${
            !firstEvents.signatureTermsChecked && !checkboxes.terms
              ? "border-red-600 "
              : "border-gray-300 dark:border-gray-600"
          } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
          onChange={(e) =>
            setCheckboxes({ ...checkboxes, terms: e.target.checked })
          }
        />
        <label
          htmlFor="terms-checkbox"
          className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          I have read and accept the{" "}
          <a
            href="#"
            className="text-blue-600 dark:text-blue-500 hover:underline"
            onClick={(e) => {
              e.preventDefault();
              openPdf("signature-terms.pdf");
            }}
          >
            Terms and Conditions
          </a>
          .
        </label>
      </div> */}
            {/* <div className="flex items-center mt-3">
        <input
          id="policy-checkbox"
          type="checkbox"
          value=""
          checked={checkboxes.privacy}
          className={`w-4 h-4 text-blue-600 bg-gray-100 ${
            !firstEvents.signatureTermsChecked && !checkboxes.privacy
              ? "border-red-600"
              : "border-gray-300 dark:border-gray-600"
          } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
          onChange={(e) =>
            setCheckboxes({ ...checkboxes, privacy: e.target.checked })
          }
        />
        <label
          htmlFor="policy-checkbox"
          className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          I have read and acknowledge the{" "}
          <a
            href="#"
            className="text-blue-600 dark:text-blue-500 hover:underline"
            onClick={(e) => {
              e.preventDefault();
              openPdf("privacy-policy.pdf");
            }}
          >
            Privacy Policy
          </a>
          .
        </label>
      </div> */}

            <div className="flex items-start mb-4 mt-5">
                <div className="flex items-center h-5">
                    <input
                        id="consent-checkbox"
                        type="checkbox"
                        value=""
                        checked={checkboxes.consent}
                        className={`w-4 h-4 text-blue-600 bg-gray-100 ${
                            !firstEvents.signatureTermsChecked && !checkboxes.consent
                                ? "border-red-600 "
                                : "border-gray-300 dark:border-gray-600"
                        } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
                        onChange={(e) =>
                            setCheckboxes({...checkboxes, consent: e.target.checked})
                        }
                    />
                </div>
                <div className="ms-2 text-sm">
                    <label
                        htmlFor="consent-checkbox"
                        className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-400"
                    >
                        Your Consent
                    </label>
                    <p
                        id="consent-helper-checkbox-text"
                        className="text-xs font-normal text-gray-900 dark:text-gray-400"
                    >
                        (I confirm that the above information is voluntarily supplied by me and I know them to be true
                        to the best of my knowledge and belief. By clicking Continue, I hereby authorise QuickTaxClaims
                        and their authorised representatives to process my PPI tax refund claims on my behalf and charge
                        48% of any rebate received from HMRC as their commission. I further understand certain
                        processing of my personal data will be made in
                        accordance with the QuickTaxClaims{" "} <a
                        href="#"
                        className="text-blue-600 dark:text-blue-500 hover:underline"
                        onClick={(e) => {
                            e.preventDefault();
                            openPdf("signature-terms.pdf");
                        }}
                    >
                        Terms of Engagement
                    </a>{" "}and
                        <a
                            href="#"
                            className="text-blue-600 dark:text-blue-500 hover:underline"
                            onClick={(e) => {
                                e.preventDefault();
                                openPdf("privacy-policy.pdf");
                            }}
                        >
                            {" "}Privacy Policy
                        </a>
                        , I have read and accepted the same)
                    </p>
                </div>
            </div>
            <div className="flex items-start ">
                <input
                    id="checkbox-1"
                    type="checkbox"
                    value=""
                    checked={checkboxes.terms}
                    className={`w-4 h-4 text-blue-600 bg-gray-100 ${
                        !firstEvents.signatureTermsChecked && !checkboxes.terms
                            ? "border-red-600 "
                            : "border-gray-300 dark:border-gray-600"
                    } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
                    onChange={(e) =>
                        setCheckboxes({...checkboxes, terms: e.target.checked})
                    }
                />
                <label
                    htmlFor="checkbox-1"
                    className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-400"
                >
                    By clicking continue, you are confirming that you have read and agree
                    with the{" "}
                    <a
                        href="#"
                        className=" underline font-bold "
                        onClick={(e) => {
                            e.preventDefault();
                            openPdf("Terms & Conditions.pdf");
                        }}
                    >
                        Terms & Conditions
                    </a>{" "}
                </label>
            </div>
        </div>
    );
};

export default Signature;
