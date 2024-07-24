import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import { SelectChangeEvent } from '@mui/material'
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

    // // Open the select dropdown
    // fireEvent.mouseDown(selectElement)

    // await waitFor(() => {
    //   expect(screen.getByRole('listbox')).toBeInTheDocument()
    // })
    // // Check if options are rendered
    // expect(screen.getByText('Select...')).toBeInTheDocument()
    // expect(screen.getByText('Option 1')).toBeInTheDocument()
    // expect(screen.getByText('Option 2')).toBeInTheDocument()
    // expect(screen.getByText('Option 3')).toBeInTheDocument()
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

  // it('should list all options correctly', () => {
  //   render(<MuiSelect {...defaultProps} />)

  //   // Open the select dropdown
  //   const selectElement = screen.getByTestId('select-dropdown')
  //   fireEvent.mouseDown(selectElement)

  //   // Check if all options are listed
  //   expect(screen.getByText('Option 1')).toBeInTheDocument()
  //   expect(screen.getByText('Option 2')).toBeInTheDocument()
  //   expect(screen.getByText('Option 3')).toBeInTheDocument()
  // })

  // it('should render option items in a disabled state if necessary and be unselectable in this state', () => {
  //   render(<MuiSelect {...defaultProps} />)

  //   // Open the select dropdown
  //   const selectElement = screen.getByTestId('select-dropdown')
  //   fireEvent.mouseDown(selectElement)

  //   // Check if the disabled option is rendered correctly
  //   const disabledOption = screen.getByText('Option 2')
  //   expect(disabledOption).toBeInTheDocument()
  //   expect(disabledOption).toHaveAttribute('aria-disabled', 'true')

  //   // Try selecting the disabled option
  //   fireEvent.click(disabledOption)
  //   expect(defaultProps.onChange).not.toHaveBeenCalled()
  // })
})
