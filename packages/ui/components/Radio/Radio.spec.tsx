import React from 'react'
import { render, fireEvent, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Radio, { Props } from './Radio'

describe('packages', () => {
  describe('ui', () => {
    const handleChangeMock = jest.fn()
    const defaultProps: Props = {
      onChange: handleChangeMock,
      checked: false,
      id: 'radio-id',
      error: false,
      label: 'Option 1',
      name: 'radio-group',
    }

    it('renders label correctly', () => {
      render(<Radio {...defaultProps} />)

      expect(screen.getByText('Option 1')).toBeInTheDocument()
    })

    it('calls onChange handler when radio is checked', () => {
      render(<Radio {...defaultProps} />)

      const radioInput = screen.getByRole('radio')

      fireEvent.click(radioInput)

      expect(handleChangeMock).toHaveBeenCalled()
    })

    it('applies success class when checked', () => {
      const checkedProps: Props = {
        ...defaultProps,
        checked: true,
      }

      render(<Radio {...checkedProps} />)

      const radioWrapper = screen.getByLabelText('Option 1').closest('label')

      expect(radioWrapper).toHaveClass('success')
    })

    it('applies error class when error is true', () => {
      const errorProps: Props = {
        ...defaultProps,
        error: true,
      }

      render(<Radio {...errorProps} />)

      const radioWrapper = screen.getByLabelText('Option 1').closest('label')

      expect(radioWrapper).toHaveClass('error')
    })
  })
})
