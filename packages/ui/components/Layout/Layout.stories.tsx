import type {Meta, StoryObj} from "@storybook/react";
import Main from "./Main";
import ClaimWrapper from "qtc-new/components/Claim/ClaimWrapper";
import ClaimStep from "qtc-new/components/Claim/ClaimStep";
import {useSystemValues} from "@qtc-repo/common/contexts/SharedContext";
import {useEffect} from '@storybook/preview-api'
import {font, STEP} from "@qtc-repo/common/constants";
import ProgressBarShell from "../ProgressBar/ProgressBar.shell";

const meta: Meta<typeof Main> = {
    title: 'Layout/Page Shell',
    component: Main,

}

export const PageShell: StoryObj<typeof Main> = {
    render: () => {
        const { setStep} = useSystemValues()
        useEffect(() => {
            setStep(STEP.STORYBOOK_SHELL)
        }, []);
        return <div className={`${font.variable} flex max-h-[calc(100vh-32px)] overflow-hidden flex-col justify-start font-sans   shadow-sm `}>
            <Main>
                <div>
                <ClaimWrapper>
                    <div className="w-full relative">
                        <ProgressBarShell />

                        <div
                            className="w-full relative flex overflow-hidden h-[calc(100vh-140px)]"
                        >
                            <ClaimStep step={STEP.STORYBOOK_SHELL}>
                                <div
                                    className={'block w-full h-[200px] sm:h-[400px] rounded-lg gap-5 sm:grid-cols-2 bg-gray-200 dark:bg-gray-700'}/>
                            </ClaimStep>
                        </div>
                    </div>
                </ClaimWrapper>
                </div>
            </Main>
            <div className={'absolute -bottom-4 left-0 shadow-md w-full h-8 bg-white dark:bg-gray-900 z-50'} />
        </div>
    }
}
export default meta;