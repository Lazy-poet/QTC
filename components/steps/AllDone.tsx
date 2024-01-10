import Confetti from "react-confetti";
import {useEffect, useState} from "react";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@/libs/constants";
import {useInterval} from "@/hooks/useInterval";

const AllDone = () => {
    const {step} = useSystemValues()
    const [showConfetti, setShowConfetti] = useState(false)
    const [opacity, setOpacity] = useState(1)
    const intervalFn = () => {
        if (step === STEP.ALL_DONE) {
            setOpacity(op => +(op - .1).toFixed(2));
        }
    }
    useInterval(intervalFn, opacity > 0 ? 500 : null)

    useEffect(() => {
        if (step === STEP.ALL_DONE) {
            setOpacity(1)
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 6000)
        }
    }, [step])
    return (
        <>
            {showConfetti && <Confetti width={800} height={300} opacity={opacity}/>}
            <div className="mb-8 md:mb-20"/>
        </>

    );
};

export default AllDone;
