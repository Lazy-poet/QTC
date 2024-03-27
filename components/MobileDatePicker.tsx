import React, {useEffect, useState} from 'react';
import dayjs from "dayjs";
import {DateField} from '@mui/x-date-pickers/DateField';
import {THEME, useThemeContext} from "@/contexts/ThemeContext";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@/libs/constants";

const MobileDatePicker = () => {
    const {theme} = useThemeContext()
    const {setFirstEvents, firstEvents, userData, setUserData, setStepValid} = useSystemValues()
    const [hasError, setHasError] = useState(false)
    const {day, month, year} = userData;

    const handleMobileDOBChange = (val: dayjs.Dayjs | null, context: any) => {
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
        setFirstEvents({...firstEvents, day: false, month: false, year: false})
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
                    format="DD MMMM, YYYY"
                    onChange={handleMobileDOBChange}
                    className={"icon-input"}
                    sx={{
                        '.MuiInputBase-root': {
                            outline: 'none',
                            padding: 0,
                            '& fieldset.MuiOutlinedInput-notchedOutline': {
                                border: 'none'
                            }
                        },
                        '.MuiInputBase-input': {
                            padding: '16px',
                            borderRadius: '8px',
                            fontSize: '18px',
                            border: `0px solid ${theme === THEME.DARK ? '#4b5563' : '#6B7280'} !important`,
                            '&:focus': {
                                border: '1px solid #1c64f2 !important',
                            },
                        }
                    }}
                    minDate={dayjs('1923-01-01')}
                    maxDate={dayjs('2005-12-31')}
                    fullWidth
                    value={dayjs(`${month}-${day}-${year}`)}
                    shouldRespectLeadingZeros={false}
                />
                <span className="form-icon"></span>
            </div>
        </div>
    );
};

export default MobileDatePicker;