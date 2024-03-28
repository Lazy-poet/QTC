import React, {useEffect, useState} from 'react'
import {SectionIds, STEP, ToastError} from "@/libs/constants";
import {FormControl, MenuItem, Select} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InputHelper from "@/components/InputHelper";
import {useSystemValues} from "@/contexts/ValueContext";
import {SelectChangeEvent} from "@mui/material/Select";
import {toast} from "sonner";
import MobileDatePicker from "@/components/BasicInfo/MobileDatePicker";

const DOB = () => {
    const {
        userData,
        setUserData,
        firstEvents,
        setFirstEvents,
        setStepValid,
        stepValid,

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

    const valid_year = userData.year && +userData.year >= 1923 && +userData.year <= 2005
    useEffect(() => {
        if (userData.day && userData.month && valid_year) {
            toast.dismiss(ToastError.DOB)
        }

        setStepValid(s => ({
            ...s,
            [STEP.DOB]: !!(userData.day && userData.month && valid_year)
        }))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userData]);
    return (

        <div className=" form-group w-full sm:col-span-2" id={SectionIds.DOB}>
            <div
                className={`w-full mb-2 ${
                    firstEvents.day || firstEvents.month || firstEvents.year
                        ? ""
                        : stepValid[STEP.DOB]
                            ? "success"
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
            <div className={"block sm:hidden w-full col-span-2"}>
                <MobileDatePicker/>
            </div>
            <div id="birthday" className="hidden sm:grid gap-5 sm:grid-cols-3">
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
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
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
                                              sx={{fontSize: '18px'}}>
                                        Select...
                                    </MenuItem>
                                    {Dates &&
                                        Dates.map((item: string, index: number) => (
                                            <MenuItem key={index} value={item}
                                                      sx={{fontSize: '18px'}}>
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
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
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
                                              sx={{fontSize: '18px'}}>
                                        Select...
                                    </MenuItem>
                                    {Months &&
                                        Months.map((item: string, index: number) => (
                                            <MenuItem
                                                key={index}
                                                value={("0" + (index + 1)).slice(-2)}
                                                sx={{fontSize: '18px'}}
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
                            : valid_year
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
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                value={+userData.year < 1923 || +userData.year > 2005 ? '' : userData.year}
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
                                <MenuItem value="" disabled sx={{fontSize: '18px'}}>
                                    Select...
                                </MenuItem>
                                {Years &&
                                    Years.map((item: string, index: number) => (
                                        <MenuItem key={index} value={item}
                                                  sx={{fontSize: '18px'}}>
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
    )
}

export default DOB