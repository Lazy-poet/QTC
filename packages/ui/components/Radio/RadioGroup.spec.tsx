import { fireEvent, render, screen } from '@testing-library/react'
import RadioGroup, { RadioGroupProps } from './RadioGroup'

describe('RadioGroup Component Testing', () => {
  const radioProps: RadioGroupProps = {
    label: 'Radio Group Label',
    children: (
      <>
        <input type="radio" id="radio1" name="radiogroup" value="option1" />
        <label htmlFor="radio1">Option 1</label>
        <input type="radio" id="radio2" name="radiogroup" value="option2" />
        <label htmlFor="radio2">Option 2</label>
      </>
    ),
    success: false,
    error: false,
    helper: 'Helper text for the radio group',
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

  it('Should applies success class when success prop is true', () => {
    const successProps: RadioGroupProps = {
      ...radioProps,
      success: true,
    }

    render(<RadioGroup {...successProps} />)

    const labelElement = screen.getByText('Radio Group Label')

    expect(labelElement).toHaveClass('text-green-700')
  })

  it('Should applies error class when error prop is true', () => {
    const errorProps: RadioGroupProps = {
      ...radioProps,
      error: true,
    }

    render(<RadioGroup {...errorProps} />)

    const labelElement = screen.getByText('Radio Group Label')

    expect(labelElement).toHaveClass('error')
  })

  it('Should renders helper text correctly', () => {
    render(<RadioGroup {...radioProps} />)

    expect(screen.getByText('Helper text for the radio group')).toBeInTheDocument()
  })

  describe('RadioGroup Component', () => {
    const defaultProps: RadioGroupProps = {
      label: 'Choose an option',
      children: (
        <>
          <input type="radio" id="option1" name="options" value="option1" />
          <label htmlFor="option1">Option 1</label>
          <input type="radio" id="option2" name="options" value="option2" />
          <label htmlFor="option2">Option 2</label>
          <input type="radio" id="option3" name="options" value="option3" />
          <label htmlFor="option3">Option 3</label>
        </>
      ),
      id: 'radioGroup1',
      success: false,
      error: false,
      helper: 'Please select one option',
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
