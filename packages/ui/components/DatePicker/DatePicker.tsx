import { useEffect, useState } from 'react'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { SelectChangeEvent } from '@mui/material/Select'
import { DatePickerProps } from './type'
import dynamic from 'next/dynamic'
import useViewportSize from '@qtc-repo/common/hooks/useViewportSize'

const MobileDatePicker = dynamic(() => import('./MobileDatePicker'), {})

const MuiSelect = dynamic(() => import('../Select/MuiSelect'), {})

const DatePicker = ({
  handleFormChange,
  minYear,
  maxYear,
  value,
  firstEvents,
  handleFieldError,
  readOnly,
}: DatePickerProps) => {
  const [Dates, setDates] = useState<string[]>([])
  const Months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]
  const [Years, setYears] = useState<string[]>([])
  const [inputFocused, setInputFocused] = useState({
    day: false,
    month: false,
    year: false,
  })
  const isMobile = useViewportSize().width <= 480
  const handleMUISelectChange = (e: SelectChangeEvent) => {
    handleFormChange(e.target.name, e.target.value)
  }
  useEffect(() => {
    const _dates = []
    for (let d = 1; d <= 31; d++) {
      _dates.push(('0' + d).slice(-2))
    }
    setDates(_dates)
    const _years = []
    for (let y = maxYear; y >= minYear; y--) {
      _years.push(y.toString())
    }
    setYears(_years)
  }, [maxYear, minYear])

  const valid_year = value?.year && +value?.year >= minYear && +value?.year <= maxYear

  useEffect(() => {
    const valid = value?.day && value?.month && valid_year
    handleFieldError(!valid)
  }, [value])

  return (
    <>
      <div
        className={`mb-2 w-full ${
          firstEvents?.day || firstEvents?.month || firstEvents?.year
            ? ''
            : value?.day && value?.month && valid_year
              ? 'success'
              : 'error'
        }`}
      >
        <label htmlFor="birthday" className="block text-lg font-bold text-gray-900 dark:text-white">
          Date of birth
        </label>
      </div>
      {isMobile ? (
        <div className={'col-span-2 w-full'}>
          <MobileDatePicker
            firstEvents={firstEvents}
            handleFormChange={handleFormChange}
            maxYear={maxYear}
            minYear={minYear}
            handleFieldError={handleFieldError}
            value={value}
            readOnly={readOnly}
          />
        </div>
      ) : (
        <div id="birthday" className="grid gap-5 sm:grid-cols-3">
          <div className="grid grid-cols-2 gap-5 sm:col-span-2">
            <div>
              <MuiSelect
                id="day"
                name="day"
                value={value?.day}
                onChange={handleMUISelectChange}
                onFocus={() => setInputFocused(prev => ({ ...prev, day: true }))}
                onBlur={() => setInputFocused({ ...inputFocused, day: false })}
                readOnly={readOnly}
                error={!firstEvents.day && !inputFocused.day && !value?.day}
                success={!inputFocused.day && !!value?.day}
                options={Dates.map(date => ({ label: date, value: date }))}
              />
              {!value?.day && !firstEvents?.day && !inputFocused?.day ? (
                <InputHelper text="Select day" error />
              ) : (
                <InputHelper text="Day" />
              )}
            </div>
            <div>
              <MuiSelect
                id="month"
                name="month"
                value={value?.month}
                onChange={handleMUISelectChange}
                onFocus={() => setInputFocused(prev => ({ ...prev, month: true }))}
                onBlur={() => setInputFocused({ ...inputFocused, month: false })}
                readOnly={readOnly}
                error={!firstEvents.month && !inputFocused.month && !value?.month}
                success={!inputFocused.month && !!value?.month}
                options={Months.map((month, index) => ({ label: month, value: ('0' + (index + 1)).slice(-2) }))}
              />
              {!value?.month && !firstEvents?.month && !inputFocused?.month ? (
                <InputHelper text="Select month" error />
              ) : (
                <InputHelper text="Month" />
              )}
            </div>
          </div>
          <div>
            <MuiSelect
              id="year"
              name="year"
              value={+value?.year < minYear || +value?.year > maxYear ? '' : value?.year}
              onChange={handleMUISelectChange}
              onFocus={() => setInputFocused(prev => ({ ...prev, year: true }))}
              onBlur={() => setInputFocused({ ...inputFocused, year: false })}
              readOnly={readOnly}
              error={!firstEvents.year && !inputFocused.year && !value?.year}
              success={!inputFocused.year && !!value?.year}
              options={Years.map(year => ({ label: year, value: year }))}
            />
            {!value?.year && !firstEvents?.year && !inputFocused?.year ? (
              <InputHelper text="Select year" error />
            ) : (
              <InputHelper text="Year" />
            )}
          </div>
        </div>
      )}
    </>
  )
}
export default DatePicker
