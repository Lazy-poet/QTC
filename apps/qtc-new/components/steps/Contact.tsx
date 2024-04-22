import {useEffect} from "react";
import {useSystemValues} from "@/contexts/ValueContext";
import {Brands, STEP, ToastError} from "@/libs/constants";
import {toast} from "sonner";
import BasicInfo from "@/components/BasicInfo/BasicInfo";
import Address from "./Address";
import {SectionIds} from "@/libs/constants";
import {Email, Phone} from "@/components/Contact";

const Details = ({offscreen}: { offscreen?: boolean }) => {
    const {
        firstEvents,
        titleRef,
        step,
        detailsChecked: checked,
        setDetailsChecked: setChecked,
        openPdf,
        setStepValid,
        brand,
        stepValid
    } = useSystemValues();

    useEffect(() => {
        if (!titleRef.current) return;
        if (step === STEP.CONTACT) {
            setTimeout(() => titleRef.current?.classList.add("flash"), 0);
        } else {
            titleRef.current?.classList.remove("flash");
        }
    }, [titleRef, step]);

    const valid = stepValid[STEP.PHONE] && stepValid[STEP.EMAIL];

    useEffect(() => {
        setStepValid(prev => ({...prev, [STEP.CONTACT]: valid}))
        //eslint-disable-next-line
    }, [valid]);

    return (
        <>
            <div className="grid gap-5 mb-5 sm:grid-cols-2">
                {brand === Brands.QTC && <BasicInfo/>}
                <Phone offscreen={offscreen}/>
                <Email offscreen={offscreen}/>

                {brand === Brands.ACG && <div className="sm:col-span-2" id={SectionIds.ADDRESS}>
                    <Address/>
                </div>
                }
            </div>
            <div className="flex items-start " id={SectionIds.CONTACT_CONFIRM}
                 onClick={() => {
                     setChecked(!checked)
                     localStorage.setItem("details_checked", JSON.stringify(!checked))
                     if (!checked) {
                         toast.dismiss(ToastError.DETAILS_CONFIRMATION)
                     }
                 }}>
                <input
                    id="radio-confirm-1"
                    type="checkbox"
                    value=""
                    checked={checked}
                    className={`${
                        !firstEvents.details && !checked
                            ? "error"
                            : "border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600"
                    } w-4 h-4 text-blue-600 bg-gray-100 rounded dark:ring-offset-gray-800 dark:bg-gray-700 cursor-pointer`}
                    onChange={(e) => {

                        setChecked(e.target.checked)
                    }
                    }
                />
                <label
                    htmlFor="raido-confirm-1"
                    className={`ml-2 text-sm font-medium  ${!firstEvents.details && !checked ? 'text-red-600 dark:text-red-500' : 'text-gray-500 dark:text-gray-300'}`}
                    onClick={e => e.preventDefault()}

                >
                    I confirm that I have read the {" "}
                    <a
                        href="#"
                        className="text-blue-600 dark:text-blue-500 underline"
                        onClick={(e) => {
                            e.preventDefault();
                            openPdf("privacy-policy.pdf");
                        }}
                    >
                        Privacy Policy
                    </a> of Quick Tax Claims Limited and authorise the company to process my personal data as set out
                    therein.
                </label>
            </div>
            <div className="max-h-0 absolute overflow-hidden">
                <Address offscreen/>
            </div>
        </>
    );
};

export default Details;
