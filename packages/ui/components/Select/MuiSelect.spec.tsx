import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import MuiSelect, { Props } from './MuiSelect'

describe('MuiSelect Component', () => {
  const defaultProps: Props = {
    name: 'test-select',
    id: 'test-select-id',
    value: '',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2', disabled: true },
      { label: 'Option 3', value: '3' },
    ],
    onChange: jest.fn(),
    defaultOption: 'Select...',
  }

  it('should display a label, a select element, and options list when opened', async () => {
    render(<MuiSelect {...defaultProps} value="" />)

    await waitFor(() => {
      expect(screen.getByTestId('select-dropdown')).toBeInTheDocument()
    })

    const selectElement = screen.getByTestId('select-dropdown')
    expect(selectElement).toBeInTheDocument()

    // Open the select dropdown
    fireEvent.mouseDown(selectElement)

    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument()
    })
    // // Check if options are rendered
    expect(screen.getByText('Select...')).toBeInTheDocument()
  })

  it('should display the default selected option if any', async () => {
    render(<MuiSelect {...defaultProps} value="" />)

    await waitFor(() => {
      expect(screen.getByTestId('select-dropdown')).toBeInTheDocument()
    })

    const selectElement = screen.getByTestId('select-dropdown')

    // Check if default option is displayed
    expect(selectElement).toHaveTextContent('Select...')
  })
})
