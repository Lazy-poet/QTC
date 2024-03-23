import React from "react";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@/libs/constants";
import LinearBuffer from "@/components/LinearBuffer";

const Spinner = ({
                     className,
                     helper,
                     timer,
                 }: {
    className?: string;
    helper?: string;
    large?: boolean;
    timer?: number;
}) => {
    const {step} = useSystemValues();
    return (
        <div
            role="status"
            className={`flex flex-col items-center justify-center gap-4 ${className}`}
        >
            {helper && (
                <p
                    dangerouslySetInnerHTML={{__html: helper}}
                    className="block mx-auto text-center text-[22px] text-[#0E1428]"
                />
            )}
            <span className="sr-only">Loading...</span>
            {step === STEP.SIGNATURE ? (
                <div className="">
                    <div className="w-full min-w-[400px]">
                        <LinearBuffer timer={timer!}/>
                    </div>
                    <p className="block mx-auto text-center text-[25px] text-[#0E1428] font-bold mt-[30px]">
                        Submitting your claim
                    </p>
                    <p className="block mx-auto text-center text-base text-[#0E1428] font-light mt-[15px]">
                        Please be patient...
                    </p>
                </div>
            ) : (
                <div className="custom-spinner"/>
            )}
            {}
        </div>
    );
};

export default Spinner;
