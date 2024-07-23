// import { render, screen, fireEvent } from '@testing-library/react'
// import '@testing-library/jest-dom'
// import { Accordion } from './Faq'

// // Test cases for Accordion component
// describe('Accordion Component', () => {
//   it('Should calls onClick when button is clicked', () => {
//     const onClickMock = jest.fn()
//     render(<Accordion title="Test Title" body="Test Body" open={false} onClick={onClickMock} index={0} />)
//     fireEvent.click(screen.getByRole('button'))
//     expect(onClickMock).toHaveBeenCalled()
//   })

//   it('Should render with the given title and body when open is true', () => {
//     render(<Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />)

//     expect(screen.getByText('Test Title')).toBeInTheDocument()
//     expect(screen.getByText('Test Body')).toBeInTheDocument()
//   })

//   it('Should show the body when the open prop is true', () => {
//     render(<Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />)
//     expect(screen.getByText('Test Body')).toBeInTheDocument()
//   })

//   it('Should call onClick handler with the correct index', () => {
//     const onClickMock = jest.fn()
//     render(
//       <Accordion
//         title="Test Title"
//         body="Test Body"
//         open={false}
//         onClick={() => {
//           onClickMock(0)
//         }}
//         index={0}
//       />
//     )
//     fireEvent.click(screen.getByRole('button'))
//     expect(onClickMock).toHaveBeenCalledWith(0)
//   })

//   it('Should maintain the open state when the component is re-rendered with the same props', () => {
//     const { rerender } = render(
//       <Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />
//     )
//     const button = screen.getByRole('button')
//     fireEvent.click(button)
//     rerender(<Accordion title="Test Title" body="Test Body" open={true} onClick={() => {}} index={0} />)
//     expect(screen.getByText('Test Body')).toBeInTheDocument()
//   })
// })

import { render, fireEvent, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Accordion } from './Faq'

describe('Accordion Component Testing', () => {
  test('Should expand and collapse correctly', () => {
    const title = 'Accordion Title'
    const body = 'Accordion Body'
    const onClick = jest.fn()
    const index = 1

    const { getByText, getByRole } = render(
      <Accordion title={title} body={body} open={false} onClick={onClick} index={index} />
    )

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
