import type {Meta, StoryObj} from "@storybook/react";
import Main from "./Main";
import ClaimWrapper from "qtc-new/components/Claim/ClaimWrapper";
import ClaimStep from "qtc-new/components/Claim/ClaimStep";
import {useSystemValues} from "@qtc-repo/common/contexts/SharedContext";
import {useEffect} from '@storybook/preview-api'
import {font} from "@qtc-repo/common/constants";
import ProgressBarShell from "../ProgressBar/ProgressBar.shell";

const meta: Meta<typeof Main> = {
    title: 'Layout/Page Shell',
    component: Main,

}

export const PageShell: StoryObj<typeof Main> = {
    render: () => {
        const {step, setStep} = useSystemValues()
        useEffect(() => {
            setStep(-2)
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
                            <ClaimStep step={-2}>
                                <div
                                    className={'block w-full h-[200px] sm:h-[400px] rounded-lg gap-5 sm:grid-cols-2 bg-gray-200 dark:bg-gray-700'}/>
                            </ClaimStep>
                        </div>
                    </div>
                </ClaimWrapper>
                </div>
            </Main>
            <div className={'fixed -bottom-4 shadow-md w-screen h-10 bg-white dark:bg-gray-900 z-50'} />
        </div>
    }
}
export default meta;