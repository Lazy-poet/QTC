import { render, fireEvent, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Accordion } from './Faq'

describe('Accordion Component Testing', () => {
  test('Should expand and collapse correctly', () => {
    const title = 'Accordion Title'
    const body = 'Accordion Body'
    const onClick = jest.fn()
    const index = 1

    const { getByRole } = render(<Accordion title={title} body={body} open={false} onClick={onClick} index={index} />)

    const button = getByRole('button')
    const bodyContent = screen.getByTestId('accordion-body')

    // Check initial state (collapsed)
    expect(bodyContent).toHaveClass('hidden')

    // Simulate click to expand
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)

    // Rerender with updated props (open=true)
    render(<Accordion title={title} body={body} open={true} onClick={onClick} index={index} />)

    // Check expanded state
    expect(bodyContent).toHaveClass('hidden')

    // Simulate click to collapse
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(2)

    // Rerender with updated props (open=false)
    render(<Accordion title={title} body={body} open={false} onClick={onClick} index={index} />)

    // Check collapsed state again
    expect(bodyContent).toHaveClass('hidden')
  })
})
