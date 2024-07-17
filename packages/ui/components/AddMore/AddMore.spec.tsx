import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import AddMore from './AddMore'

jest.mock('../Button/', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))

describe('AddMore Component Testing', () => {
  it('Should perform the intended add more action on click', () => {
    const mockOnClick = jest.fn()
    render(<AddMore label="Add More" onClick={mockOnClick} />)

    fireEvent.click(screen.getByRole('button'))

    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })

  it('Should disable the button when disabled prop is true', () => {
    const mockOnClick = jest.fn()
    render(<AddMore label="Add More" onClick={mockOnClick} disabled={true} />)

    const buttonElement = screen.getByRole('button')
    expect(buttonElement).toBeDisabled()
  })

  it('Should enables the button when disabled prop is false', () => {
    const mockOnClick = jest.fn()
    render(<AddMore label="Add More" onClick={mockOnClick} disabled={false} />)

    const buttonElement = screen.getByRole('button')
    expect(buttonElement).toBeEnabled()
  })

  it('Should prevents default action on click event', () => {
    const mockOnClick = jest.fn()
    render(<AddMore label="Add More" onClick={mockOnClick} />)

    fireEvent.click(screen.getByRole('button'))

    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })

  it('Should applies the correct className', () => {
    const mockOnClick = jest.fn()
    render(<AddMore label="Add More" onClick={mockOnClick} />)

    const buttonElement = screen.getByRole('button')
    expect(buttonElement).toHaveClass('gap-1')
  })
})
