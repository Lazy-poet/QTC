import React, {MouseEvent} from 'react';
import NextButton from "@qtc-repo/ui/components/Button/NextButton";
import Image from "next/image";
import HeroImg from "@qtc-repo/assets/images/hero.png";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@qtc-repo/common/constants";

const QtcHero = () => {
    const {brand, setStep, setReady, nextButtonRef, stepLoading} = useSystemValues()
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setStep(STEP.EARNINGS);
        setReady(true);
    }

    return (
        <>
            <div className="max-w-screen-xl mx-auto px-4 md:px-20 py-8 lg:py-24"
                 style={{opacity: brand === null ? 0 : 1}}>
                <div className="grid lg:grid-cols-12 lg:gap-8 xl:gap-0">
                    <div className="mr-auto place-self-center lg:col-span-7">
                        <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl text-gray-900 dark:text-white">
                            Claim Your PPI Tax Refund Today!
                        </h1>
                        <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">
                            Now you can claim a tax refund in 60 seconds…
                            <i>Guaranteed!</i> – simply click the button below to get started!</p>

                        <NextButton
                            onClick={handleClick}
                            timer={"It only takes a minute!"}
                            label={"Start now"}
                            loading={stepLoading}
                            buttonRef={nextButtonRef}
                        />
                    </div>
                    <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
                        <Image
                            className="object-cover min-h-[460px]"
                            src={HeroImg}
                            alt="mockup"
                            quality={100}
                            loading={"lazy"}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default QtcHero;