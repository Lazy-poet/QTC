import React, {useState} from "react";
import {useInterval} from "@/hooks/useInterval";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@/libs/constants";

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
    const [progress, setProgress] = useState(0);
    const intervalFn = () => {
        if (!timer) return;
        if (progress < 100) {
            setProgress((prog) =>
                Math.min(Math.trunc(prog + 100 / (timer / 100)), 100)
            );
        }
    };
    useInterval(intervalFn, 80); //using 80ms delay just to create some visual delay after 100% before moving to next step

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
                    <div className="w-full min-w-[400px] bg-gray-200 rounded-full h-1.5 ">
                        <div
                            className="bg-[#00a400] h-1.5 rounded-full transition-width duration-100 ease-linear"
                            style={{width: progress + "%"}}
                        ></div>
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
