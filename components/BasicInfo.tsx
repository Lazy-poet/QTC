import InputHelper from "@/components/InputHelper";
import {FormControl, MenuItem, Select} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import React, {useEffect, useState} from "react";
import {useSystemValues} from "@/contexts/ValueContext";
import {SelectChangeEvent} from "@mui/material/Select";
import {toast} from "sonner";
import {SectionIds, ToastError} from "@/libs/constants";

const BasicInfo = ({hero = true}: { hero?: boolean }) => {
    const {
        userData,
        setUserData,
        firstEvents,
        setFirstEvents,
    } = useSystemValues();
    const [Dates, setDates] = useState<string[]>([]);
    const Months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const [Years, setYears] = useState<string[]>([]);
    const [inputFocused, setInputFocused] = useState({
        firstName: false,
        lastName: false,
        day: false,
        month: false,
        year: false,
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
    const handleMUISelectChange = (e: SelectChangeEvent) => {
        const value = e.target.value;
        handleFormChange(e.target.name, value);
    };

    useEffect(() => {
        const _dates = [];
        for (let d = 1; d <= 31; d++) {
            _dates.push(("0" + d).slice(-2));
        }
        setDates(_dates);
        const _years = [];
        for (let y = 2005; y >= 1923; y--) {
            _years.push(y.toString());
        }
        setYears(_years);
    }, []);
    useEffect(() => {
        if (userData.firstName.length > 1) {
            toast.dismiss(ToastError.FIRST_NAME)
        }
        if (userData.lastName.length > 1) {
            toast.dismiss(ToastError.LAST_NAME)
        }
        if (userData.day) {
            toast.dismiss(ToastError.BIRTH_DAY)
        }
        if (userData.month) {
            toast.dismiss(ToastError.BIRTH_MONTH)
        }
        if (userData.year) {
            toast.dismiss(ToastError.BIRTH_YEAR)
        }
    }, [userData]);
    return (
        <>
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
            >
                <label
                    htmlFor="first-name"
                    className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                    First name(s)
                </label>
                <div className="icon-input">
                    <input
                        type="text"
                        name="firstName"
                        id="first-name"
                        className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg block w-full p-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white"
                        placeholder="e.g. Joe"
                        required
                        maxLength={64}
                        value={userData.firstName}
                        onFocus={() =>
                            setInputFocused((prev) => ({...prev, firstName: true}))
                        }
                        onBlur={handleInputBlur}
                        onChange={handleInputChange}
                        autoComplete="given-name"
                    />
                    <span className="form-icon"></span>
                </div>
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
                <label
                    htmlFor="last-name"
                    className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                    Last name
                </label>
                <div className="icon-input">
                    <input
                        type="text"
                        name="lastName"
                        id="last-name"
                        className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white"
                        placeholder="e.g. Bloggs"
                        required
                        maxLength={64}
                        value={userData.lastName}
                        onBlur={handleInputBlur}
                        onFocus={() =>
                            setInputFocused((prev) => ({...prev, lastName: true}))
                        }
                        onChange={handleInputChange}
                        autoComplete="family-name"
                    />
                    <span className="form-icon"></span>
                </div>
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
            <div className="form-group w-full sm:col-span-2" id={SectionIds.DOB}>
                <div
                    className={`w-full mb-2 ${
                        firstEvents.day || firstEvents.month || firstEvents.year
                            ? ""
                            : userData.day && userData.month && userData.year
                                ? "success"
                                : inputFocused.day ||
                                inputFocused.month ||
                                inputFocused.year
                                    ? ""
                                    : "error"
                    }`}
                >
                    <label
                        htmlFor="birthday"
                        className="block text-lg font-bold text-gray-900 dark:text-white"
                    >
                        Date of birth
                    </label>
                </div>

                <div id="birthday" className="grid gap-5 sm:grid-cols-3">
                    <div className="grid gap-5 grid-cols-2 sm:col-span-2">
                        <div
                            className={
                                firstEvents.day
                                    ? ""
                                    : userData.day
                                        ? "success"
                                        : inputFocused.day
                                            ? ""
                                            : "error"
                            }
                        >
                            <div className="icon-input">
                                <FormControl className="w-full mui-select">
                                    <Select
                                        id="day"
                                        name="day"
                                        className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                        value={userData.day}
                                        onChange={(e) => handleMUISelectChange(e)}
                                        displayEmpty
                                        IconComponent={ExpandMoreIcon}
                                        onFocus={() =>
                                            setInputFocused((prev) => ({...prev, day: true}))
                                        }
                                        onBlur={() =>
                                            setInputFocused({...inputFocused, day: false})
                                        }
                                    >
                                        <MenuItem value="" disabled
                                                  sx={{fontSize: {xs: "16px", sm: '18px'}}}>
                                            Select...
                                        </MenuItem>
                                        {Dates &&
                                            Dates.map((item: string, index: number) => (
                                                <MenuItem key={index} value={item}
                                                          sx={{fontSize: {xs: "16px", sm: '18px'}}}>
                                                    {item}
                                                </MenuItem>
                                            ))}
                                    </Select>
                                    <span className="form-icon"></span>
                                </FormControl>
                            </div>
                            {!userData.day && !firstEvents.day && !inputFocused.day ? (
                                <InputHelper text="Select day" error/>
                            ) : (
                                <InputHelper text="Day"/>
                            )}
                        </div>
                        <div
                            className={
                                firstEvents.month
                                    ? ""
                                    : userData.month
                                        ? "success"
                                        : inputFocused.month
                                            ? ""
                                            : "error"
                            }
                        >
                            <div className="icon-input">
                                <FormControl className="w-full mui-select">
                                    <Select
                                        id="month"
                                        name="month"
                                        className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                        value={userData.month}
                                        onChange={(e) => handleMUISelectChange(e)}
                                        onFocus={() =>
                                            setInputFocused((prev) => ({
                                                ...prev,
                                                month: true,
                                            }))
                                        }
                                        onBlur={() =>
                                            setInputFocused({...inputFocused, month: false})
                                        }
                                        displayEmpty
                                        IconComponent={ExpandMoreIcon}
                                    >
                                        <MenuItem value="" disabled
                                                  sx={{fontSize: {xs: "16px", sm: '18px'}}}>
                                            Select...
                                        </MenuItem>
                                        {Months &&
                                            Months.map((item: string, index: number) => (
                                                <MenuItem
                                                    key={index}
                                                    value={("0" + (index + 1)).slice(-2)}
                                                    sx={{fontSize: {xs: "16px", sm: '18px'}}}
                                                >
                                                    {item}
                                                </MenuItem>
                                            ))}
                                    </Select>
                                    <span className="form-icon"></span>
                                </FormControl>
                            </div>
                            {!userData.month &&
                            !firstEvents.month &&
                            !inputFocused.month ? (
                                <InputHelper text="Select month" error/>
                            ) : (
                                <InputHelper text="Month"/>
                            )}
                        </div>
                    </div>

                    <div
                        className={
                            firstEvents.year
                                ? ""
                                : userData.year
                                    ? "success"
                                    : inputFocused.year
                                        ? ""
                                        : "error"
                        }
                    >
                        <div className="icon-input">
                            <FormControl className="w-full mui-select">
                                <Select
                                    id="year"
                                    name="year"
                                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    value={userData.year}
                                    onChange={(e) => handleMUISelectChange(e)}
                                    onFocus={() =>
                                        setInputFocused((prev) => ({...prev, year: true}))
                                    }
                                    onBlur={() =>
                                        setInputFocused({...inputFocused, year: false})
                                    }
                                    displayEmpty
                                    IconComponent={ExpandMoreIcon}
                                >
                                    <MenuItem value="" disabled sx={{fontSize: {xs: "16px", sm: '18px'}}}>
                                        Select...
                                    </MenuItem>
                                    {Years &&
                                        Years.map((item: string, index: number) => (
                                            <MenuItem key={index} value={item}
                                                      sx={{fontSize: {xs: "16px", sm: '18px'}}}>
                                                {item}
                                            </MenuItem>
                                        ))}
                                </Select>
                                <span className="form-icon"></span>
                            </FormControl>
                        </div>
                        {!userData.year && !firstEvents.year && !inputFocused.year ? (
                            <InputHelper text="Select year" error/>
                        ) : (
                            <InputHelper text="Year"/>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default BasicInfo;
