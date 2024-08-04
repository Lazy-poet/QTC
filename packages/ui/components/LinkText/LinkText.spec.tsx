import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import LinkText from './LinkText'

describe('LinkText Component', () => {
  it('Should renders without crashing', () => {
    render(<LinkText text="Click me" />)
    const linkElement = screen.getByText('Click me')
    expect(linkElement).toBeInTheDocument()
  })

  it('Should displays the correct text', () => {
    render(<LinkText text="Click me" />)
    const linkElement = screen.getByText('Click me')
    expect(linkElement).toBeInTheDocument()
  })

  it('Should applies default styles when no hover prop is passed', () => {
    render(<LinkText text="Default style" />)
    const linkElement = screen.getByText('Default style')
    expect(linkElement).toHaveClass('text-blue-600 underline dark:text-blue-500')
  })

  it('Should applies hover styles when hover prop is true', () => {
    render(<LinkText text="Hover style" hover={true} />)
    const linkElement = screen.getByText('Hover style')
    expect(linkElement).toHaveClass('hover:text-blue-600 hover:underline dark:hover:text-blue-500')
  })

  it('Does not apply hover styles when hover prop is false', () => {
    render(<LinkText text="No hover style" hover={false} />)
    const linkElement = screen.getByText('No hover style')
    expect(linkElement).toHaveClass('text-blue-600 underline dark:text-blue-500')
  })

  it('Handles onClick event correctly when href is provided', () => {
    const handleClick = jest.fn()
    render(<LinkText text="Clickable link" href="https://example.com" onClick={handleClick} />)
    const linkElement = screen.getByText('Clickable link')
    fireEvent.click(linkElement)
    expect(handleClick).toHaveBeenCalled()
  })

  it('Does not follow href link and calls onClick when no href is provided', () => {
    const handleClick = jest.fn()
    render(<LinkText text="No href link" onClick={handleClick} />)
    const linkElement = screen.getByText('No href link')
    fireEvent.click(linkElement)
    expect(handleClick).toHaveBeenCalled()
  })

  it('Prevents default action when href is not provided and onClick is set', () => {
    const handleClick = jest.fn()
    render(<LinkText text="Prevent default" onClick={handleClick} />)
    const linkElement = screen.getByText('Prevent default')
    fireEvent.click(linkElement)
    expect(handleClick).toHaveBeenCalled()

    expect(linkElement.closest('a')?.getAttribute('href')).toBe('#')
  })

  it('Should render with href attribute when href is provided', () => {
    render(<LinkText text="With href" href="https://example.com" />)
    const linkElement = screen.getByText('With href')
    expect(linkElement).toHaveAttribute('href', 'https://example.com')
  })

  it('Should render with default href attribute when no href is provided', () => {
    render(<LinkText text="No href" />)
    const linkElement = screen.getByText('No href')
    expect(linkElement).toHaveAttribute('href', '#')
  })

  it('Should render with correct target attribute', () => {
    render(<LinkText text="With target" href="https://example.com" />)
    const linkElement = screen.getByText('With target')
    expect(linkElement).toHaveAttribute('target', '__blank')
  })
})
