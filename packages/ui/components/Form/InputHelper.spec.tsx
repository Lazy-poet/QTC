import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import InputHelper from './InputHelper'

describe('InputHelper Component', () => {
  it('Should render null when no text and children are provided', () => {
    const { container } = render(<InputHelper />)
    expect(container.firstChild).toBeNull()
  })

  it('Should render text correctly when provided', () => {
    render(<InputHelper text="This is a helper text" />)
    const textElement = screen.getByText('This is a helper text')
    expect(textElement).toBeInTheDocument()
  })

  it('Should render children correctly when provided', () => {
    render(
      <InputHelper>
        <span>Child element</span>
      </InputHelper>
    )
    const childElement = screen.getByText('Child element')
    expect(childElement).toBeInTheDocument()
  })

  it('Should render text and children correctly when both are provided', () => {
    render(
      <InputHelper text="Helper text">
        <span>Child element</span>
      </InputHelper>
    )
    expect(screen.getByText('Helper text')).toBeInTheDocument()
    expect(screen.getByText('Child element')).toBeInTheDocument()
  })

  it('Should render multiple children correctly', () => {
    render(
      <InputHelper>
        <span>Child 1</span>
        <span>Child 2</span>
      </InputHelper>
    )
    expect(screen.getByText('Child 1')).toBeInTheDocument()
    expect(screen.getByText('Child 2')).toBeInTheDocument()
  })
})
