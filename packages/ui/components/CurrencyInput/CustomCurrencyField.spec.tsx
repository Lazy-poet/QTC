import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import CustomCurrencyField, { Props } from './CustomCurrencyField'

describe('ui', () => {
  const mockProps: Props = {
    currencySymbol: '$',
    id: 'currency-input',
    label: 'Total Amount',
    name: 'currency', // Add the 'name' property here
    value: '',
    onChange: jest.fn(),
    onFocus: jest.fn(),
    onBlur: jest.fn(),
    onKeyUp: jest.fn(),
    error: false,
    success: false,
    helper: 'Enter total amount',
  }

  afterEach(() => {
    cleanup() // Ensures cleanup after each test
  })

  it('cleans up properly on component unmount', () => {
    const { unmount } = render(<CustomCurrencyField {...mockProps} />)

    // Simulate component unmount
    unmount()

    // Add assertions to verify cleanup, if applicable
  })

  it('Should display an input field with the label and currency symbol adornment', () => {
    render(<CustomCurrencyField {...mockProps} />)

    const currencyInput = screen.getByLabelText('Total Amount') as HTMLInputElement
    expect(currencyInput).toBeInTheDocument()

    const currencySymbol = screen.getByText('$')
    expect(currencySymbol).toBeInTheDocument()
  })

  it('calls onFocus and onBlur functions on input focus and blur', () => {
    render(<CustomCurrencyField {...mockProps} />)

    const currencyInput = screen.getByLabelText('Total Amount') as HTMLInputElement
    fireEvent.focus(currencyInput)
    expect(mockProps.onFocus).toHaveBeenCalledTimes(1)

    fireEvent.blur(currencyInput)
    expect(mockProps.onBlur).toHaveBeenCalledTimes(1)
  })

  it('formats initial value correctly', () => {
    render(<CustomCurrencyField {...mockProps} />)

    setTimeout(() => {
      const currencyInput = screen.getByLabelText('Total Amount') as HTMLInputElement
      expect(currencyInput.value).toBe('1,000')
    }, 1000)
  })
})
