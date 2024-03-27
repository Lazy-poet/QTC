import React, {useEffect, useRef, useState} from 'react';
import dayjs from "dayjs";
import {DateField} from '@mui/x-date-pickers/DateField';
import {THEME, useThemeContext} from "@/contexts/ThemeContext";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@/libs/constants";
import {TextField} from "@mui/material";
import {Simulate} from "react-dom/test-utils";
import input = Simulate.input;
import {red} from "@mui/material/colors";

const MobileDatePicker = () => {
    const {theme} = useThemeContext()
    const {setFirstEvents, firstEvents, userData, setUserData, setStepValid} = useSystemValues()
    const [hasError, setHasError] = useState(false)
    const [isEmpty, setIsEmpty] = useState(true)
    const {day, month, year} = userData;

    const handleMobileDOBChange = (val: dayjs.Dayjs | null, context: any) => {
        console.log('fired')
        setFirstEvents({...firstEvents, day: false, month: false, year: false})
        if (!val) return
        const day = val.get('date')
        const month = val.get('month') + 1
        const year = val.get('year')
        const obj = {} as Record<string, any>
        if (!day || !month || !year) {
            setHasError(true)
        }

        obj.day = day ? ("0" + day).slice(-2) : ''
        obj.month = month ? ("0" + month).slice(-2) : ''
        obj.year = year ? year.toString() : ''
        setUserData({...userData, ...obj})
        localStorage.setItem("usr_data", JSON.stringify({...userData, ...obj}));

        if (context.validationError) {
            setHasError(true)
        } else {
            setHasError(false)
        }

    }
    useEffect(() => {
        setStepValid(p => ({...p, [STEP.DOB]: !hasError}))
    }, [hasError]);
    useEffect(() => {
        const {day, month, year} = userData;
        const error = !day || !month || !year || (+year < 1923 || +year > 2005)
        setHasError(error);
        setStepValid(p => ({...p, [STEP.DOB]: !error}));
    }, [userData]);

    const ref = useRef<HTMLInputElement>(null)

    const val = ref.current?.value;

    console.log('input value', userData)
    return (
        <div
            className={
                firstEvents.day
                    ? ""
                    : !hasError
                        ? "success"
                        : "error"
            }
        >
            <div className="icon-input w-full">
                <DateField
                    color='error'
                    format="DD MMMM, YYYY"
                    onChange={handleMobileDOBChange}
                    className={`icon-input ${isEmpty ? 'empty' : ''}`}
                    inputProps={{
                        onBlur: (e) => {
                            const empty = e.target.value === 'DD MMMM, YYYY'
                            setIsEmpty(empty);
                        }
                    }}
                    sx={{
                        '.MuiInputBase-root': {
                            outline: 'none',
                            padding: 0,
                            border: 'none',
                            '& fieldset.MuiOutlinedInput-notchedOutline': {
                                border: 'none'
                            }
                        },
                        '.MuiInputBase-input': {
                            padding: '16px',
                            borderRadius: '8px',
                            fontSize: '18px',
                            // opacity: .5,
                            background: `1px solid ${theme === THEME.DARK ? '#4b5563' : '#D1D5DB'} !important`,
                            border: `1px solid ${theme === THEME.DARK ? '#4b5563' : '#D1D5DB'} !important`,
                            '&:focus': {
                                border: '1px solid #1c64f2 !important',
                            },
                            '&::placeholder': {
                                color: 'red !important',
                            }
                        },
                        // '& .MuiInputBase-input::placeholder': {
                        //     color: 'red !important'
                        // }
                    }}
                    minDate={dayjs('1923-01-01')}
                    maxDate={dayjs('2005-12-31')}
                    fullWidth
                    value={dayjs(`${month}-${day}-${year}`)}
                    shouldRespectLeadingZeros={false}
                    // slots={{
                    //     textField: (params) => <TextField variant='filled' {...params}
                    //                                       inputProps={{class: `bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white`}}/>
                    // }}
                />
                <span className="form-icon"></span>
            </div>
        </div>
    );
};

export default MobileDatePicker;