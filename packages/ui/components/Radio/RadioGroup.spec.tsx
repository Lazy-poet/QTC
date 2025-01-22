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

  it('Should renders label correctly', () => {
    render(<RadioGroup {...radioProps} />)

    expect(screen.getByText('Radio Group Label')).toBeInTheDocument()
  })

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

    const selectedElement = screen.getByLabelText('Option1')

    expect(selectedElement).toHaveClass('text-green-700')
  })

  it('Should apply error class when error prop is true', () => {
    const errorProps: RadioGroupProps = {
      ...radioProps,
      error: true,
    }

    render(<RadioGroup {...errorProps} />)

    const labelElement = screen.getByText('Radio Group Label')

    expect(labelElement).toHaveClass('error')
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
      value: '',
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

      // Select the first radio button
      fireEvent.click(option1)
      expect(option1.checked).toBeTruthy()
      expect(option2.checked).toBeFalsy()
      expect(option3.checked).toBeFalsy()

      // Select another radio button (simulate selecting a different option)
      fireEvent.click(option2)
      expect(option1.checked).toBeFalsy()
      expect(option2.checked).toBeTruthy()
      expect(option3.checked).toBeFalsy()

      // Select another radio button (simulate selecting a different option)
      fireEvent.click(option3)
      expect(option1.checked).toBeFalsy()
      expect(option2.checked).toBeFalsy()
      expect(option3.checked).toBeTruthy()
    })
  })
})
