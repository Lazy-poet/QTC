import { useEffect, useRef, useState } from 'react'
import { THEME, useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import dayjs from 'dayjs'
import { LocalizationProvider, DateField } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePickerProps } from './type'
const MobileDatePicker = (props: DatePickerProps) => {
  const { theme } = useThemeContext()

  const [hasError, setHasError] = useState(false)
  const [isEmpty, setIsEmpty] = useState(true)
  const { day, month, year } = props.value || {}

  const handleMobileDOBChange = (val: dayjs.Dayjs | null, context: any) => {
    if (!val) return
    const day = val.get('date')
    const month = val.get('month') + 1
    const year = val.get('year')
    const obj = {} as Record<string, any>
    if (!day || !month || !year) {
      setHasError(true)
    }
    obj.day = day ? ('0' + day).slice(-2) : ''
    obj.month = month ? ('0' + month).slice(-2) : ''
    obj.year = year ? year.toString() : ''
    props.handleFormChange('day', obj.day)
    props.handleFormChange('year', obj.year)
    props.handleFormChange('month', obj.month)

    if (context.validationError) {
      setHasError(true)
    } else {
      setHasError(false)
    }
  }

  useEffect(() => {
    props.handleFieldError(hasError)
  }, [hasError])

  useEffect(() => {
    const { day, month, year } = props.value || {}
    const error = !day || !month || !year || +year < props.minYear || +year > props.maxYear
    setHasError(error)
    props.handleFieldError(error)
  }, [props.value])
  const inputRef = useRef<HTMLInputElement>(null)

  // WORKAROUND TO ENFORCE NUMERIC INPUT IN ALL FIELDS
  useEffect(() => {
    if (!inputRef.current) return
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'inputmode') {
          const inputmode = inputRef.current?.getAttribute?.('inputmode')
          if (inputmode !== 'numeric' && inputRef.current) {
            inputRef.current.inputMode = 'numeric'
          }
        }
      })
    })
    observer.observe(inputRef.current, {
      attributes: true,
    })
    return () => {
      observer.disconnect()
    }
  }, [])
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className={props.firstEvents?.day ? '' : !hasError ? 'success' : 'error'}>
        <div className="icon-input w-full">
          <DateField
            color="error"
            format="DD/MM/YYYY"
            onChange={handleMobileDOBChange}
            className={`icon-input ${isEmpty ? 'empty' : ''}`}
            inputRef={inputRef}
            readOnly={props.readOnly}
            inputProps={{
              onBlur: e => {
                const empty = e.target.value === 'DD MMMM, YYYY'
                setIsEmpty(empty)
              },
            }}
            sx={{
              '.MuiInputBase-root': {
                outline: 'none',
                padding: 0,
                border: 'none',
                '& fieldset.MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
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
                },
              },
            }}
            minDate={dayjs(`${props.minYear}/01/01`)}
            maxDate={dayjs(`${props.maxYear}/12/31`)}
            fullWidth
            value={dayjs(`${month}/${day}/${year}`)}
            shouldRespectLeadingZeros={false}
          />
          <span className="form-icon"></span>
        </div>
      </div>
    </LocalizationProvider>
  )
}

export default MobileDatePicker
