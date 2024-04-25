import React, {useEffect, useRef, useState} from 'react';
import {DateField} from '@mui/x-date-pickers/DateField';
import {THEME, useThemeContext} from "@qtc-repo/common/contexts/ThemeContext";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@qtc-repo/common/constants";
import dayjs from "dayjs";

const MobileDatePicker = () => {
    const {theme} = useThemeContext()
    const {stepValid, setFirstEvents, firstEvents, userData, setUserData, setStepValid} = useSystemValues()
    const [hasError, setHasError] = useState(false)
    const [isEmpty, setIsEmpty] = useState(true)
    const {day, month, year} = userData;
    const handleMobileDOBChange = (val: dayjs.Dayjs | null, context: any) => {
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
        localStorage.setItem('step_valid', JSON.stringify(stepValid))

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
    const inputRef = useRef<HTMLInputElement>(null)

    // WORKAROUND TO ENFORCE NUMERIC INPUT IN ALL FIELDS
    useEffect(() => {
        if (!inputRef.current) return
        const observer = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'inputmode') {
                    const inputmode = inputRef.current?.getAttribute?.('inputmode');
                    if (inputmode !== 'numeric' && inputRef.current) {
                        inputRef.current.inputMode = 'numeric'
                    }
                }
            });
        });
        observer.observe(inputRef.current, {
            attributes: true,
        });
        return () => {
            observer.disconnect();
        };
    }, []);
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
                    inputRef={inputRef}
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
                            background: `1px solid ${theme === THEME.DARK ? '#4b5563' : '#D1D5DB'} !important`,
                            border: `1px solid ${theme === THEME.DARK ? '#4b5563' : '#D1D5DB'} !important`,
                            '&:focus': {
                                border: '1px solid #1c64f2 !important',
                            },
                            '&::placeholder': {
                                color: 'red !important',
                            }
                        },
                    }}
                    minDate={dayjs('1923/01/01')}
                    maxDate={dayjs('2005/12/31')}
                    fullWidth
                    value={dayjs(`${month}/${day}/${year}`)}
                    shouldRespectLeadingZeros={false}
                />
                <span className="form-icon"></span>
            </div>
        </div>
    );
};

export default MobileDatePicker;