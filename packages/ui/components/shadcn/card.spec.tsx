import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from './card'

// Mocking `cn` function if needed
jest.mock('@qtc-repo/common/utils', () => ({
  cn: (...classNames: string[]) => classNames.join(' '),
}))

describe('Card Component Testing', () => {
  it('Should render with default styles', () => {
    render(<Card>Card Content</Card>)
    const card = screen.getByText('Card Content')
    expect(card).toBeInTheDocument()
    expect(card).toHaveClass('rounded-xl border bg-card text-card-foreground shadow')
  })

  it('Should apply custom className', () => {
    render(<Card className="custom-class">Card Content</Card>)
    const card = screen.getByText('Card Content')
    expect(card).toHaveClass('custom-class')
  })

  it('Should forward refs', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<Card ref={ref}>Card Content</Card>)
    const card = screen.getByText('Card Content')
    expect(ref.current).toBe(card)
  })
})

// Tests for CardHeader component
describe('CardHeader Component Testing', () => {
  it('Should render with default styles', () => {
    render(<CardHeader>Header Content</CardHeader>)
    const header = screen.getByText('Header Content')
    expect(header).toBeInTheDocument()
    expect(header).toHaveClass('flex flex-col space-y-1.5 p-6')
  })

  it('Should apply custom className', () => {
    render(<CardHeader className="custom-header">Header Content</CardHeader>)
    const header = screen.getByText('Header Content')
    expect(header).toHaveClass('custom-header')
  })

  it('Should forward refs', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<CardHeader ref={ref}>Header Content</CardHeader>)
    const header = screen.getByText('Header Content')
    expect(ref.current).toBe(header)
  })
})

// Tests for CardTitle component
describe('CardTitle Component Testing', () => {
  it('Should render with default styles', () => {
    render(<CardTitle>Title Content</CardTitle>)
    const title = screen.getByText('Title Content')
    expect(title).toBeInTheDocument()
    expect(title).toHaveClass('font-semibold leading-none tracking-tight')
  })

  it('Should apply custom className', () => {
    render(<CardTitle className="custom-title">Title Content</CardTitle>)
    const title = screen.getByText('Title Content')
    expect(title).toHaveClass('custom-title')
  })

  it('Should forward refs', () => {
    const ref = React.createRef<HTMLParagraphElement>()
    render(<CardTitle ref={ref}>Title Content</CardTitle>)
    const title = screen.getByText('Title Content')
    expect(ref.current).toBe(title)
  })
})

// Tests for CardDescription component
describe('CardDescription Component Testing', () => {
  it('Should render with default styles', () => {
    render(<CardDescription>Description Content</CardDescription>)
    const description = screen.getByText('Description Content')
    expect(description).toBeInTheDocument()
    expect(description).toHaveClass('text-sm text-muted-foreground')
  })

  it('should apply custom className', () => {
    render(<CardDescription className="custom-description">Description Content</CardDescription>)
    const description = screen.getByText('Description Content')
    expect(description).toHaveClass('custom-description')
  })

  it('should forward refs', () => {
    const ref = React.createRef<HTMLParagraphElement>()
    render(<CardDescription ref={ref}>Description Content</CardDescription>)
    const description = screen.getByText('Description Content')
    expect(ref.current).toBe(description)
  })
})

// Tests for CardContent component
describe('CardContent Component Testing', () => {
  it('should render with default styles', () => {
    render(<CardContent>Content Content</CardContent>)
    const content = screen.getByText('Content Content')
    expect(content).toBeInTheDocument()
    expect(content).toHaveClass('px-1.5 pt-0 sm:p-6')
  })

  it('should apply custom className', () => {
    render(<CardContent className="custom-content">Content Content</CardContent>)
    const content = screen.getByText('Content Content')
    expect(content).toHaveClass('custom-content')
  })

  it('should forward refs', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<CardContent ref={ref}>Content Content</CardContent>)
    const content = screen.getByText('Content Content')
    expect(ref.current).toBe(content)
  })
})

// Tests for CardFooter component
describe('CardFooter Component Testing', () => {
  it('should render with default styles', () => {
    render(<CardFooter>Footer Content</CardFooter>)
    const footer = screen.getByText('Footer Content')
    expect(footer).toBeInTheDocument()
    expect(footer).toHaveClass('flex items-center p-6 pt-0')
  })

  it('should apply custom className', () => {
    render(<CardFooter className="custom-footer">Footer Content</CardFooter>)
    const footer = screen.getByText('Footer Content')
    expect(footer).toHaveClass('custom-footer')
  })

  it('should forward refs', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<CardFooter ref={ref}>Footer Content</CardFooter>)
    const footer = screen.getByText('Footer Content')
    expect(ref.current).toBe(footer)
  })
})
