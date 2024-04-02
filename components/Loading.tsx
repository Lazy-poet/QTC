import {useSystemValues} from "@/contexts/ValueContext";
import Spinner from "./Spinner";
import {STEP} from "@/libs/constants";
import Logo from "./Logo";
import {useEffect} from "react";
import Utils from "@/libs/utils";

const Loading = () => {
    useEffect(() => {
        Utils.disableScroll();

        return Utils.enableScroll;
    }, []);
    const {
        userData: {firstName},
        step,
        submittingClaims,
    } = useSystemValues();
    return (
        <div
            className="fixed w-screen h-screen top-0 left-0 z-50 bg-[#f7f7f7] flex flex-col gap-2 items-center justify-center p-5 darks:bg-gray-700">
            {(step === STEP.REFUNDS || step === STEP.SIGNATURE) && (
                <div className=" text-sm">
                    <Logo dark/>
                </div>
            )}
            <Spinner
                className="my-2"
                large
                {...(step === STEP.REFUNDS && {
                    timer: 3000,
                    helper: `Checking your Information, <span style="font-weight: bold">${firstName}</span>`,
                })}
                {...(submittingClaims && {
                    timer: 5000,
                })}
            />
        </div>
    );
};

export default Loading;
