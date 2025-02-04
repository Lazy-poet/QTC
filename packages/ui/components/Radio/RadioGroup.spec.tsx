import { fireEvent, render, screen } from '@testing-library/react'
import RadioGroup, { RadioGroupProps } from './RadioGroup'

const options = [
  { label: 'Option 1', value: 'Option 1' },
  { label: 'Option 2', value: 'Option 2' },
  { label: 'Option 3', value: 'Option 3' },
]
describe('RadioGroup Component Testing', () => {
  const radioProps = {
    label: 'Radio Group Label',
    options,
    error: false,
    helper: 'Helper text for the radio group',
    value: '',
    onChange: () => {},
  }

  it('Should render multiple radio elements together', () => {
    render(<RadioGroup {...radioProps} />)

    expect(screen.getByLabelText('Option 1')).toBeInTheDocument()
    expect(screen.getByLabelText('Option 2')).toBeInTheDocument()
  })

  it('Should applies success class when a value is selected', () => {
    const successProps: RadioGroupProps = {
      ...radioProps,
      value: 'Option 1',
    }

    render(<RadioGroup {...successProps} />)

    const selectedElement = screen.getByLabelText('Option 1')

    expect(selectedElement).toHaveClass('text-green-500')
  })

  it('Should apply error class when error prop is true', () => {
    const errorProps: RadioGroupProps = {
      ...radioProps,
      error: true,
    }

    render(<RadioGroup {...errorProps} />)

    const selectedElement = screen.getByLabelText('Option 1')

    expect(selectedElement).toHaveClass('text-red-500')
  })

  it('Should render helper text correctly', () => {
    render(<RadioGroup {...radioProps} />)

    expect(screen.getByText('Helper text for the radio group')).toBeInTheDocument()
  })

  describe('RadioGroup Component', () => {
    const defaultProps: RadioGroupProps = {
      label: 'Choose an option',
      options,
      id: 'radioGroup1',
      error: false,
      helper: 'Please select one option',
      value: 'Option 1',
      onChange: () => {},
    }

    it('should check that only one radio button can be selected at once in the group', () => {
      render(<RadioGroup {...defaultProps} />)

      const option1 = screen.getByLabelText('Option 1') as HTMLInputElement
      const option2 = screen.getByLabelText('Option 2') as HTMLInputElement
      const option3 = screen.getByLabelText('Option 3') as HTMLInputElement

      // Initially, no radio button should be checked
      expect(option1.checked).toBeFalsy()
      expect(option2.checked).toBeFalsy()
      expect(option3.checked).toBeFalsy()

      const option1Button = screen.getByRole('radio', { name: 'Option 1' })
      const option2Button = screen.getByRole('radio', { name: 'Option 2' })
      const option3Button = screen.getByRole('radio', { name: 'Option 3' })

      expect(option1Button.getAttribute('aria-checked')).toBe('true')
      expect(option2Button.getAttribute('aria-checked')).toBe('false')
      expect(option3Button.getAttribute('aria-checked')).toBe('false')
    })
  })
})
