import React, {useEffect, useState} from 'react'
import {SectionIds, STEP, ToastError} from "@/libs/constants";
import TextInput from "@/components/TextInput";
import InputHelper from "@/components/InputHelper";
import {useSystemValues} from "@/contexts/ValueContext";
import {toast} from "sonner";

type Props = {
    hero?: boolean
}

const Name = ({hero}: Props) => {
    const {
        userData,
        setUserData,
        firstEvents,
        setFirstEvents,
        setStepValid
    } = useSystemValues();
    const [inputFocused, setInputFocused] = useState({
        firstName: false,
        lastName: false,
    });
    const handleFormChange = (key: string, value: string) => {
        const data = {
            ...userData,
            [key]: value,
        };
        setUserData(data);
        setFirstEvents({
            ...firstEvents,
            [key]: false,
        });
        localStorage.setItem("usr_data", JSON.stringify(data));
    };
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let {name, value} = e.target;
        switch (name) {
            case "firstName":
            case "lastName":
                value = value
                    .replace(/\s+(\S)/g, "-$1") //replace spaces with '-'
                    .replace(/-+/g, "-") //enforce the occurence of only one consecutive hyphen
                    .replace(/[^a-z\-\s]/gi, "")
                    .replace(/^-+/, "");
                value = value.charAt(0).toUpperCase() + value.slice(1);
                break;
        }
        handleFormChange(name, value);
    };
    const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        let {name, value} = e.target;
        setInputFocused({...inputFocused, [name]: false});
        if (!value) return;
        value = value.replace(/-$/g, "").replace(/\s+$/g, "");
        handleFormChange(name, value);
    };
    useEffect(() => {
        if (userData.firstName.length > 1) {
            toast.dismiss(ToastError.FIRST_NAME)
        }
        if (userData.lastName.length > 1) {
            toast.dismiss(ToastError.LAST_NAME)
        }
        setStepValid(s => ({...s, [STEP.NAME]: userData.firstName.length > 1 && userData.lastName.length > 1}))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userData]);
    return (
        <div className={"grid gap-5 w-full sm:grid-cols-2"}>
            <div
                className={`form-group ${!hero ? "w-full sm:col-span-2 " : ""} ${
                    firstEvents.firstName
                        ? ""
                        : userData.firstName.length > 1
                            ? "success"
                            : inputFocused.firstName
                                ? ""
                                : "error"
                }`}
                id={SectionIds.NAME}
            ><TextInput name="firstName"
                        id="first-name"
                        placeholder="e.g. Joe"
                        onFocus={() =>
                            setInputFocused((prev) => ({...prev, firstName: true}))
                        }
                        onBlur={handleInputBlur}
                        onChange={handleInputChange}
                        value={userData.firstName}
                        label={'First name(s)'}
                        autoComplete="given-name"/>

                {firstEvents.firstName ? (
                    ""
                ) : !userData.firstName && !inputFocused.firstName ? (
                    <InputHelper text="Please let us know your first name" error/>
                ) : (
                    userData.firstName.length === 1 &&
                    !inputFocused.firstName && (
                        <InputHelper text="Please enter a valid name" error/>
                    )
                )}
            </div>
            <div
                className={`form-group ${!hero ? "w-full sm:col-span-2 " : ""} ${
                    firstEvents.lastName
                        ? ""
                        : userData.lastName.length > 1
                            ? "success"
                            : inputFocused.lastName
                                ? ""
                                : "error"
                }`}
            >
                <TextInput label={"Last name"}
                           name="lastName"
                           placeholder="e.g. Bloggs"
                           autoComplete="family-name"
                           value={userData.lastName}
                           onFocus={() =>
                               setInputFocused((prev) => ({...prev, lastName: true}))
                           }
                           onBlur={handleInputBlur}
                           onChange={handleInputChange}
                           id="last-name"/>
                {firstEvents.lastName ? (
                    ""
                ) : !userData.lastName && !inputFocused.lastName ? (
                    <InputHelper text="Please let us know your last name" error/>
                ) : (
                    userData.lastName.length === 1 &&
                    !inputFocused.lastName && (
                        <InputHelper text="Please enter a valid name" error/>
                    )
                )}
            </div>
        </div>
    )
}

export default Name