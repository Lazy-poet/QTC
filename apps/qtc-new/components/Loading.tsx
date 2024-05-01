import {useSystemValues} from "@/contexts/ValueContext";
import Spinner from "./Spinner";
import {STEP} from "@qtc-repo/common/constants";
import Logo from "./Logo";
import {useEffect} from "react";
import Utils from "@qtc-repo/common/utils";
import {THEME, useThemeContext} from "@qtc-repo/common/contexts/ThemeContext";

const Loading = () => {
    const {
        userData: {firstName},
        step,
        submittingClaims,
        showBackdrop
    } = useSystemValues();
    useEffect(() => {
        if (showBackdrop) return
        Utils.disableScroll();

        return Utils.enableScroll;
    }, []);

    const {theme} = useThemeContext()
    return (
        <div
            className="fixed w-screen h-screen top-0 left-0 z-50 bg-[#f7f7f7] flex flex-col gap-2 items-center justify-center p-5 dark:bg-gray-700">
            {(step === STEP.REFUNDS || step === STEP.SIGNATURE) && (
                <div className=" text-sm">
                    <Logo dark={theme === THEME.LIGHT} preventDefault/>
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
