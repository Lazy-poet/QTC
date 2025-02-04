import { render, fireEvent, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Accordion } from './Faq'
import { Accordion as AccordionShadcn } from '@radix-ui/react-accordion'

describe('Accordion Component Testing', () => {
  test('Should expand and collapse correctly', () => {
    const title = 'Accordion Title'
    const body = 'Accordion Body'
    const onClick = jest.fn()
    const index = 1

    const { getByRole, rerender } = render(
      <AccordionShadcn type="single" collapsible>
        <Accordion title={title} body={body} open={false} onClick={onClick} index={index} />
      </AccordionShadcn>
    )

    const button = getByRole('button')

    // Check initial state (collapsed)
    expect(screen.queryByText(body)).not.toBeInTheDocument()

    // Simulate click to expand
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)

    // Rerender with updated props (open=true)
    rerender(
      <AccordionShadcn type="single" collapsible>
        <Accordion title={title} body={body} open onClick={onClick} index={index} />
      </AccordionShadcn>
    )

    // Check expanded state
    expect(screen.getByText(body)).toBeInTheDocument()

    // Simulate click to collapse
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(2)

    // Rerender with updated props (open=false)
    rerender(
      <AccordionShadcn type="single" collapsible>
        <Accordion title={title} body={body} open={false} onClick={onClick} index={index} />
      </AccordionShadcn>
    )

    // Check collapsed state again
    expect(screen.queryByText(body)).not.toBeInTheDocument()
  })
})
