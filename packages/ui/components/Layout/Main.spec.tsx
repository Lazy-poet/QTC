import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Main from './Main'

describe('Main Component Testing', () => {
  it('Should render without crashing', () => {
    render(<Main>Test Content</Main>)
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('Should apply the correct classes to the outer div', () => {
    render(<Main>Test Content</Main>)
    const outerDiv = screen.getByText('Test Content').closest('div')
    expect(outerDiv).toHaveClass(
      'flex min-h-[100%] w-full flex-grow flex-col justify-center items-center bg-gradient-to-b from-gray-50 to-transparent dark:from-gray-900 dark:to-gray-900'
    )
  })

  it('Should apply the correct classes to the main element', () => {
    render(<Main>Test Content</Main>)
    const mainElement = screen.getByText('Test Content').closest('main')
    expect(mainElement).toHaveClass('w-full relative overflow-x-hidden')
  })

  it('Should render children properly inside the main element', () => {
    render(
      <Main>
        <span>Child Element</span>
      </Main>
    )
    expect(screen.getByText('Child Element')).toBeInTheDocument()
  })

  it('Should not apply unexpected classes to the outer div', () => {
    render(<Main>Test Content</Main>)
    const outerDiv = screen.getByText('Test Content').closest('div')
    expect(outerDiv).not.toHaveClass('unexpected-class')
  })
})
