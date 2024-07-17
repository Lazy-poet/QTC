import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Divider from './Divider'

describe('Divider Component', () => {
  it('Should renders without crashing', () => {
    render(<Divider>Test Divider</Divider>)
    const dividerElement = screen.getByText('Test Divider')
    expect(dividerElement).toBeInTheDocument()
  })

  it('Should displays the children prop correctly', () => {
    render(<Divider>Test Divider</Divider>)
    const dividerText = screen.getByText('Test Divider')
    expect(dividerText).toBeInTheDocument()
  })

  it('Should applies correct styles', () => {
    render(<Divider>Styled Divider</Divider>)
    const dividerElement = screen.getByText('Styled Divider').parentElement
    expect(dividerElement).toHaveClass(
      'm-0 my-4 shrink-0 border-0 border-gray-900/0.2 dark:border-gray-400 flex whitespace-nowrap text-center'
    )
    expect(dividerElement).toHaveClass(
      'before:w-full before:content-[""] before:border-t-gray-200 dark:before:border-t-gray-700 before:self-center before:border-t-2'
    )
    expect(dividerElement).toHaveClass(
      'after:w-full dark:after:border-t-gray-700 after:border-t-gray-200 after:border-t-2 after:content-[""] after:self-center'
    )
  })

  it('Should render children with correct styles', () => {
    render(<Divider>Content</Divider>)
    const childElement = screen.getByText('Content')
    expect(childElement).toHaveClass('inline-block px-[0.6rem] text-gray-500 dark:text-gray-400')
  })

  // Optional: Test if dynamic content is rendered correctly
  it('Should render dynamic content correctly', () => {
    const dynamicContent = 'Dynamic Content'
    render(<Divider>{dynamicContent}</Divider>)
    const childElement = screen.getByText(dynamicContent)
    expect(childElement).toBeInTheDocument()
  })
})
