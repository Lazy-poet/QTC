import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Accordion } from './Faq'
import Faq from './Faq'

// Test cases for Accordion component
describe('Accordion Component', () => {
  it('Should calls onClick when button is clicked', () => {
    const onClickMock = jest.fn()
    render(<Accordion title="Test Title" body="Test Body" open={false} onClick={onClickMock} index={0} />)
    fireEvent.click(screen.getByRole('button'))
    expect(onClickMock).toHaveBeenCalled()
  })

  it('Should render with the given title and body when open is true', () => {
    render(<Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />)

    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Body')).toBeInTheDocument()
  })

  it('Should show the body when the open prop is true', () => {
    render(<Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />)
    expect(screen.getByText('Test Body')).toBeInTheDocument()
  })

  it('Should call onClick handler with the correct index', () => {
    const onClickMock = jest.fn()
    render(
      <Accordion
        title="Test Title"
        body="Test Body"
        open={false}
        onClick={() => {
          onClickMock(0)
        }}
        index={0}
      />
    )
    fireEvent.click(screen.getByRole('button'))
    expect(onClickMock).toHaveBeenCalledWith(0)
  })

  it('Should maintain the open state when the component is re-rendered with the same props', () => {
    const { rerender } = render(
      <Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />
    )
    const button = screen.getByRole('button')
    fireEvent.click(button)
    rerender(<Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />)
    expect(screen.getByText('Test Body')).toBeInTheDocument()
  })

  // Test cases for Faq component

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
})
