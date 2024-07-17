import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DatePicker from './DatePicker'
import { DatePickerProps } from './type'

jest.mock('./MobileDatePicker', () => () => <div>MobileDatePicker</div>)
jest.mock(
  '../Select/MuiSelect',
  () =>
    ({ id, name, value, onChange, onFocus, onBlur, readOnly, error, success, options }: any) => (
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={readOnly}
        className={error ? 'error' : success ? 'success' : ''}
      >
        {options.map((option: any) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )
)

jest.mock('@qtc-repo/ui/components/Form/InputHelper', () => ({ text, error }: { text: string; error?: boolean }) => (
  <div className={error ? 'input-helper-error' : 'input-helper'}>{text}</div>
))

describe('DatePicker Component Testing', () => {
  const mockProps: DatePickerProps = {
    handleFormChange: jest.fn(),
    handleFieldError: jest.fn(),
    minYear: 2000,
    maxYear: 2024,
    value: { day: '', month: '', year: '' },
    firstEvents: { day: false, month: false, year: false },
    readOnly: false,
  }

  it('Should render without errors', () => {
    render(<DatePicker {...mockProps} />)
    const labelElement = screen.getByText('Date of birth')
    expect(labelElement).toBeInTheDocument()
  })

  it('Renders date, month, and year options correctly', () => {
    render(<DatePicker {...mockProps} />)

    const dayOptions = screen.getAllByRole('option')
    expect(dayOptions.some(option => option.textContent === '01')).toBe(true)

    const monthOption = screen.getByRole('option', { name: 'January' })
    expect(monthOption).toBeInTheDocument()

    const yearOption = screen.getByRole('option', { name: '2000' })
    expect(yearOption).toBeInTheDocument()
  })

  it('Shows error message if no value is selected and not focused', () => {
    render(<DatePicker {...mockProps} />)

    expect(screen.getByText('Select day')).toBeInTheDocument()
    expect(screen.getByText('Select month')).toBeInTheDocument()
    expect(screen.getByText('Select year')).toBeInTheDocument()
  })
})
