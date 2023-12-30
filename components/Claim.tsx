import {Dispatch, SetStateAction, useEffect} from "react";
import ProgressBar from "@/components/ProgressBar";
import {STEP, DBData} from "@/libs/constants";
import SidePanel from "@/components/SidePanel";
import StepAlert from "@/components/StepAlert";
import {useSystemValues} from "@/contexts/ValueContext";
import dynamic from "next/dynamic";
import Spinner from "./Spinner";
import ClaimStep from "./ClaimStep";
import {toast} from "sonner";

const Contact = dynamic(() => import("@/components/steps/Contact"), {
    loading: () => <Spinner/>,
});
const Income = dynamic(() => import("@/components/steps/Income"), {
    loading: () => <Spinner/>,
});
const Payouts = dynamic(() => import("@/components/steps/Payouts"), {
    loading: () => <Spinner/>,
});

const Signature = dynamic(() => import("@/components/steps/Signature"), {
    loading: () => <Spinner/>,
});

const Insurance = dynamic(() => import("@/components/steps/Insurance"), {
    loading: () => <Spinner/>,
});

const Lenders = dynamic(() => import("@/components/steps/Lenders"), {
    loading: () => <Spinner/>,
});
const Refunds = dynamic(() => import("@/components/steps/Refunds"), {
    loading: () => <Spinner/>,
});
const Summary = dynamic(() => import("@/components/steps/Summary"), {
    loading: () => <Spinner/>,
});
const AllDone = dynamic(() => import("@/components/steps/AllDone"), {
    loading: () => <Spinner/>,
});

type ClaimProps = {
    setReady: Dispatch<SetStateAction<boolean>>;
    data: DBData[];
};

export const calculateOurFee = (value: number) => {
    let feePercentage = 48;
    return +((value / 100) * feePercentage).toFixed(2);
};

function Claim({setReady, data}: ClaimProps) {
    const {
        taxYears,
        setTaxYears,
        claimValue,
        step,
        setStep,
        scrollToTop,
        currentStepHeight,
    } = useSystemValues();

    const handleTaxYearsChange = (key: string, value: string) => {
        setTaxYears({
            firstEvents: {
                ...taxYears.firstEvents,
                [key]: false,
            },
            tax_years: {
                ...taxYears.tax_years,
                [key]: value,
            },
        });
    };

    useEffect(() => {
        // always scroll to top on step change
        scrollToTop()
        // dismiss all toasts on step change
        toast.dismiss()
    }, [step]);

    return (
        <section>
            <div className="max-w-screen-xl lg:flex justify-start">
                <div className="flex items-start mx-auto lg:w-[45rem] px-4 sm:px-8 xl:px-0">
                    <div className="w-full relative">
                        <ProgressBar
                            step={step}
                            goToPrevStep={() => setStep((step) => step - 1)}
                        />

                        <StepAlert step={step}/>
                        <div
                            style={{
                                height: currentStepHeight,
                            }}
                            className="w-full relative flex overflow-hidden"
                        >
                            <ClaimStep step={STEP.CONTACT}>
                                <Contact/>
                            </ClaimStep>
                            <ClaimStep step={STEP.EARNINGS}>
                                <Income/>
                            </ClaimStep>
                            <ClaimStep step={STEP.SIGNATURE}>
                                <Signature/>
                            </ClaimStep>
                            <ClaimStep step={STEP.INSURANCE}>
                                <Insurance/>
                            </ClaimStep>
                            <ClaimStep step={STEP.REFUNDS}>
                                <Refunds/>
                            </ClaimStep>
                            <ClaimStep step={STEP.LENDERS}>
                                <Lenders/>
                            </ClaimStep>
                            <ClaimStep step={STEP.SUMMARY}>
                                <Summary/>
                            </ClaimStep>

                            <ClaimStep step={STEP.ALL_DONE}>
                                <AllDone/>
                            </ClaimStep>
                        </div>
                    </div>
                </div>
                <div className="hidden w-full max-w-md p-12 lg:h-auto lg:block"/>

                <div className="z-10">
                    <SidePanel amount={claimValue} step={step}/>
                </div>
            </div>
        </section>
    );
}

export default Claim;
