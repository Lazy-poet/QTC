import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Faq from './Faq'

describe('Faq Component', () => {
  it('Should renders with a list of questions', () => {
    const questions = [
      { title: 'Question 1', body: 'Answer 1' },
      { title: 'Question 2', body: 'Answer 2' },
    ]
    render(<Faq questions={questions} />)
    expect(screen.getByText('Question 1')).toBeInTheDocument()
    expect(screen.getByText('Question 2')).toBeInTheDocument()
  })

  it('Renders correctly with no questions', () => {
    render(<Faq questions={[]} />)
    expect(screen.getByText('Frequently asked questions')).toBeInTheDocument()
    expect(screen.queryByText('Question 1')).toBeNull()
    expect(screen.queryByText('Question 2')).toBeNull()
  })

  it('Should not render the FAQ section if the questions prop is empty', () => {
    render(<Faq questions={[]} />)

    expect(screen.getByText('Frequently asked questions')).toBeInTheDocument()

    expect(screen.queryByText('Question 1')).toBeNull()
    expect(screen.queryByText('Question 2')).toBeNull()

    expect(screen.queryByTestId('accordion-container')).toBeNull()
  })

  it('Should correctly handle the FAQ title rendering', () => {
    const questions = [
      { title: 'Question 1', body: 'Answer 1' },
      { title: 'Question 2', body: 'Answer 2' },
    ]

    render(<Faq questions={questions} />)

    expect(screen.getByText('Frequently asked questions')).toBeInTheDocument()
  })
})
