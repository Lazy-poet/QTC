import {useState} from "react";
import {validateEmail} from "@/libs/utils";
import {useSystemValues} from "@/contexts/ValueContext";
import {DATA8_TOKEN} from "@/libs/constants";

enum RESULT {
    VALID = "Valid",
    INVALID = "Invalid",
    INCONCLUSIVE = "Inconclusive",
    CATCHALL = "CatchAll",
    GREYLISTED = "GreyListed",
}

export const useEmailValidator = () => {
    const {setEmailValidation} = useSystemValues();
    const [lastResult, setLastResult] = useState<{
        email: string;
        isValid: boolean;
    } | null>(null);

    const ValidateEmail = async (email: string): Promise<boolean> => {
        return await new Promise((resolve) => {
            setEmailValidation((prev) => ({...prev, loading: true}));

            if (lastResult?.email === email) {
                setEmailValidation((prev) => ({...prev, loading: false}));
                return resolve(lastResult.isValid);

            }
            if (!validateEmail(email)) {
                setEmailValidation({loading: false, isValid: false});
                setLastResult({email, isValid: false});
                setEmailValidation((prev) => ({...prev, loading: false}));
                return resolve(false);
            }

            fetch("https://webservices.data-8.co.uk/EmailValidation/IsValid.json", {
                method: "POST",
                headers: {
                    Authorization: DATA8_TOKEN,
                },
                body: JSON.stringify({email, level: "Address"}),
            })
                .then((res) => res.json())
                .then((data) => {
                    if (data.Status.ErrorMessage) {
                        console.log("Error message", data.Status.ErrorMessage);
                    }
                    const isValid = data.Result === RESULT.VALID;

                    setLastResult({email, isValid});
                    setEmailValidation({loading: false, isValid});
                    resolve(isValid);
                })
                .catch(() => {
                    resolve(false);
                })
                .finally(() => {
                    setEmailValidation((prev) => ({...prev, loading: false}));
                })
        });
    };
    return {
        ValidateEmail,
    };
};
