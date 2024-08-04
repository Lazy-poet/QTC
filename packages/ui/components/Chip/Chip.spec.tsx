import { render, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Chip from './Chip'

describe('Chip Component Testing', () => {
  const onClearMock = jest.fn()

  const defaultProps = {
    label: 'Example Chip',
    onClear: onClearMock,
  }

  it('Should show the provided label', () => {
    const { getByText, getByRole } = render(<Chip {...defaultProps} />)

    const chipElement = getByText('Example Chip')
    expect(chipElement).toBeInTheDocument()
  })

  it('Renders chip with default blue color', () => {
    const { getByText, getByRole } = render(<Chip {...defaultProps} />)

    const clearIcon = getByRole('button')
    expect(clearIcon).toBeInTheDocument()
    expect(clearIcon).toHaveClass('bg-blue-300')
  })

  it('Should call onClear when Clear icon is clicked', () => {
    const { getByRole } = render(<Chip {...defaultProps} />)

    const clearIcon = getByRole('button')
    fireEvent.click(clearIcon)

    expect(onClearMock).toHaveBeenCalledTimes(1)
  })

  it('Should render chip with red color variant', () => {
    const { getByText, getByRole } = render(<Chip {...defaultProps} color="red" />)

    const chipElement = getByText('Example Chip')
    expect(chipElement).toBeInTheDocument()

    const clearIcon = getByRole('button')
    expect(clearIcon).toBeInTheDocument()
    expect(clearIcon).toHaveClass('bg-red-300')
  })

  it('Should render chip with yellow color variant', () => {
    const { getByText, getByRole } = render(<Chip {...defaultProps} color="yellow" />)

    const chipElement = getByText('Example Chip')
    expect(chipElement).toBeInTheDocument()

    const clearIcon = getByRole('button')
    expect(clearIcon).toBeInTheDocument()
    expect(clearIcon).toHaveClass('bg-yellow-300')
  })

  it('Should show a delete icon for removing the chip', () => {
    const { getByTestId, getByRole } = render(<Chip {...defaultProps} />)

    const deleteIcon = getByTestId('delete-icon')
    expect(deleteIcon).toBeInTheDocument()

    const clearIcon = getByRole('button')
    fireEvent.click(clearIcon)

    expect(onClearMock).toHaveBeenCalledTimes(2)
  })
})
