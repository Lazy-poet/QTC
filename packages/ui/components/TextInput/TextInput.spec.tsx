import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom';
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

})