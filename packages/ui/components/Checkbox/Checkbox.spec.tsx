import { render, screen, fireEvent } from '@testing-library/react'
import Checkbox, { Props } from './Checkbox'

describe('Checkbox Component Testing', () => {
  it('Should renders Checkbox component with provided props', () => {
    const props: Props = {
      onChange: jest.fn(),
      checked: false,
      id: 'checkbox1',
      error: false,
      label: 'Checkbox Label',
    }

    render(<Checkbox {...props} />)

    const checboxButton = screen.getByRole('checkbox')
    expect(checboxButton).toBeInTheDocument()

    const labelElement = screen.getByText('Checkbox Label')
    expect(labelElement).toBeInTheDocument()

    expect(checboxButton.getAttribute('aria-checked')).toBe('false')
    expect(checboxButton.getAttribute('role')).toBe('checkbox')
  })

  it('Should triggers onChange function when checkbox is clicked', () => {
    const onChangeMock = jest.fn()
    const props: Props = {
      onChange: onChangeMock,
      checked: false,
      id: 'checkbox2',
      error: false,
      label: 'Checkbox Label',
    }

    render(<Checkbox {...props} />)

    const checboxButton = screen.getByRole('checkbox')

    fireEvent.click(checboxButton)

    expect(onChangeMock).toHaveBeenCalledTimes(1)
    expect(onChangeMock).toHaveBeenCalledWith(true)
  })

  it('Should displays error styles when error prop is true', () => {
    const props: Props = {
      onChange: jest.fn(),
      checked: false,
      id: 'checkbox3',
      error: true,
      label: 'Checkbox Label',
    }

    render(<Checkbox {...props} />)
    const labelElement = screen.getByText('Checkbox Label')

    expect(labelElement).toHaveClass('text-red-600 dark:text-red-500')
  })

  it('Should displays correct label styling when error prop is false', () => {
    const props: Props = {
      onChange: jest.fn(),
      checked: false,
      id: 'checkbox4',
      error: false,
      label: 'Checkbox Label',
    }

    render(<Checkbox {...props} />)
    const labelElement = screen.getByText('Checkbox Label')

    expect(labelElement).toHaveClass('text-gray-500')
    expect(labelElement).not.toHaveClass('text-red-600')
  })

  it('Should renders Checkbox checked initially when checked prop is true', () => {
    const props: Props = {
      onChange: jest.fn(),
      checked: true,
      id: 'checkbox5',
      error: false,
      label: 'Checkbox Label',
    }

    render(<Checkbox {...props} />)
    const checboxButton = screen.getByRole('checkbox')
    expect(checboxButton).toBeInTheDocument()

    expect(checboxButton.getAttribute('aria-checked')).toBe('true')
  })

  it('Should display a checkbox with the provided label', () => {
    const props: Props = {
      onChange: jest.fn(),
      checked: false,
      id: 'checkbox2',
      error: false,
      label: 'Custom Checkbox Label',
    }

    render(<Checkbox {...props} />)
    const labelElement = screen.getByText('Custom Checkbox Label')

    expect(labelElement).toBeInTheDocument()
  })
})
