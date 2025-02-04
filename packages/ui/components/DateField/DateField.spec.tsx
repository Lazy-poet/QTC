import { within, render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DatePicker from './DateField'
import { DatePickerProps } from './type'

jest.mock('./MobileDateField', () => () => <div>MobileDateField</div>)

jest.mock('@qtc-repo/ui/components/Form/InputHelper', () => ({ text, error }: { text: string; error?: boolean }) => (
  <div className={error ? 'input-helper-error' : 'input-helper'}>{text}</div>
))

describe('DatePicker Component Testing', () => {
  const mockProps: DatePickerProps = {
    onChange: jest.fn(),
    handleFieldError: jest.fn(),
    minYear: 2000,
    maxYear: 2024,
    value: { day: '', month: '', year: '' },
    firstEvents: { day: false, month: false, year: false },
    readOnly: false,
  }

  it('Should render without errors', () => {
    render(<DatePicker {...mockProps} />)
    const labelElement = screen.getByText('Select day')
    expect(labelElement).toBeInTheDocument()
  })

  it('Should display three select elements for day, month, and year with initial values', () => {
    const initialValue = { day: '01', month: '01', year: '2000' }
    const mockProps = {
      onChange: jest.fn(),
      minYear: 1900,
      maxYear: 2023,
      value: initialValue,
      firstEvents: { day: true, month: true, year: true },
      handleFieldError: jest.fn(),
      readOnly: false,
    }

    render(<DatePicker {...mockProps} />)

    const dayDropdown = screen.getByRole('combobox', { name: 'day' })
    const dayValue = within(dayDropdown).getByText('01')
    expect(dayValue).toBeInTheDocument()

    const monthDropdown = screen.getByRole('combobox', { name: 'month' })
    const monthValue = within(monthDropdown).getByText('January')
    expect(monthValue).toBeInTheDocument()

    const yearDropdown = screen.getByRole('combobox', { name: 'year' })
    const yearValue = within(yearDropdown).getByText('2000')
    expect(yearValue).toBeInTheDocument()
  })

  it('Shows error message if no value is selected and not focused', () => {
    render(<DatePicker {...mockProps} />)

    expect(screen.getByText('Select day')).toBeInTheDocument()
    expect(screen.getByText('Select month')).toBeInTheDocument()
    expect(screen.getByText('Select year')).toBeInTheDocument()
  })
})
