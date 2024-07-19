import React from 'react'
import { render, screen } from '@testing-library/react'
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
})
