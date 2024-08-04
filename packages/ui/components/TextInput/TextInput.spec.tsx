import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import TextInput, { InputProps } from './TextInput'

describe('TextInput Component Testing', () => {
  const onChangeMock = jest.fn()

  const baseProps: InputProps = {
    label: 'Username',
    name: 'username',
    id: 'username',
    value: '',
    onChange: onChangeMock,
  }

  it('Should render TextInput component with provided props', () => {
    render(<TextInput {...baseProps} />)

    const inputElement = screen.getByLabelText('Username') as HTMLInputElement

    expect(inputElement).toBeInTheDocument()
    expect(inputElement.id).toBe('username')
    expect(inputElement.value).toBe('')
  })

  it('Should render with icon and adjust styles accordingly', () => {
    const icon = <svg data-testid="test-icon" />

    render(<TextInput {...baseProps} icon={icon} />)

    const iconElement = screen.getByTestId('test-icon')
    const inputElement = screen.getByLabelText('Username') as HTMLInputElement

    expect(iconElement).toBeInTheDocument()
    expect(inputElement).toHaveClass('pl-10')
  })

  it('Should render with helper text', () => {
    render(<TextInput {...baseProps} helper="Helper text" />)

    const helperElement = screen.getByText('Helper text')

    expect(helperElement).toBeInTheDocument()
  })

  it('Should render without icon if icon prop is not provided', () => {
    render(<TextInput {...baseProps} />)

    const iconElement = screen.queryByTestId('icon')

    expect(iconElement).not.toBeInTheDocument()
  })

  it('Should render without helper text if helper prop is not provided', () => {
    render(<TextInput {...baseProps} />)

    const helperElement = screen.queryByText('Helper text')

    expect(helperElement).not.toBeInTheDocument()
  })

  it('Should displays the success icon when success is true', () => {
    render(<TextInput {...baseProps} success />)

    const formGroup: Element = screen.getByRole('textbox').closest('.form-group') as Element
    expect(formGroup).toHaveClass('success')
    const successIcon = formGroup.querySelector('.form-icon')
    console.log(successIcon?.DOCUMENT_NODE)
    expect(successIcon).toBeInTheDocument()
  })

  it('Should displays the error icon when error is true', () => {
    render(<TextInput {...baseProps} error />)

    const formGroup: Element = screen.getByRole('textbox').closest('.form-group') as Element
    expect(formGroup).toHaveClass('error')
    const errorIcon = formGroup.querySelector('.form-icon')
    expect(errorIcon).toBeInTheDocument()
  })

  it('Should displays the loading spinner when loading is true', () => {
    render(<TextInput {...baseProps} loading />)

    const formGroup: Element = screen.getByRole('textbox').closest('.form-group') as Element
    const loadingIcon = formGroup.querySelector('.animate-spin')
    expect(loadingIcon).toBeInTheDocument()
  })

  it('Should displays the correct state when success, error, and loading are all false', () => {
    render(<TextInput {...baseProps} />)

    const formGroup: Element = screen.getByRole('textbox').closest('.form-group') as Element
    expect(formGroup).not.toHaveClass('success')
    expect(formGroup).not.toHaveClass('error')
    const formIcon = formGroup.querySelector('.form-icon')
    expect(formIcon).toBeInTheDocument()
  })
})
