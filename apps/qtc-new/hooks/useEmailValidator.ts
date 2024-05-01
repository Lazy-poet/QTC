import {useState} from "react";
import {validateEmail} from "@qtc-repo/common/utils";
import {useSystemValues} from "@/contexts/ValueContext";
import {DATA8_TOKEN} from "@qtc-repo/common/constants";

enum RESULT {
    VALID = "Valid",
    INVALID = "Invalid",
    INCONCLUSIVE = "Inconclusive",
    CATCHALL = "CatchAll",
    GREYLISTED = "GreyListed",
}

export const useEmailValidator = () => {
    const {setEmailValidation, emailValidation} = useSystemValues();
    const [lastResult, setLastResult] = useState<{
        email: string;
        isValid: boolean;
    } | null>(null);

    const ValidateEmail = async (email: string): Promise<boolean> => {
        return await new Promise((resolve) => {
            const storage_data = localStorage.getItem('email_validation');
            if (storage_data) {
                const data = JSON.parse(storage_data) as typeof emailValidation & { email: string };
                if (data.email === email) {
                    setEmailValidation(prevState => ({...prevState, isValid: data.isValid}))
                    setLastResult({email, isValid: data.isValid})
                    resolve(data.isValid)
                }
            }
            setEmailValidation((prev) => ({...prev, loading: true}));

            if (lastResult?.email === email) {
                setEmailValidation((prev) => ({...prev, loading: false}));
                return resolve(lastResult.isValid);
            }

            if (!validateEmail(email)) {
                setEmailValidation(prev => ({...prev, loading: false, isValid: false}));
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
                    const isValid = data.Result === RESULT.VALID;

                    setLastResult({email, isValid});
                    setEmailValidation(prev => ({...prev, isValid}));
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
