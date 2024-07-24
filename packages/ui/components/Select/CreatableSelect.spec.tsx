import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CreatableSelect, { Props } from './CreatableSelect'
import { THEME } from '@qtc-repo/common/contexts/ThemeContext'

const mockProps: Props = {
  label: 'Test Label',
  handleChange: jest.fn(),
  handleFieldError: jest.fn(),
  value: [{ label: 'Option 1', value: 'option1' }],
  options: [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
  ],
  error: false,
  success: false,
  id: 'testSelect',
  theme: THEME.LIGHT,
}

describe('CreatableSelect Component Testing', () => {
  beforeEach(() => {
    render(<CreatableSelect {...mockProps} />)
  })

  test('should display a multivalue input field', () => {
    const inputValue = screen.getByRole('combobox')
    expect(inputValue).toBeInTheDocument()
  })

  test('each multivalue item should be a dismissible chip', () => {
    const chip = screen.getByRole('button')
    expect(chip).toBeInTheDocument()
  })

  test('clicking the select input or the dropdown icon should expand/collapse the menu list', async () => {
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    const selectInput = screen.getByRole('combobox')
    userEvent.click(selectInput)
    await waitFor(() => expect(screen.getByRole('listbox')).toBeInTheDocument())
  })

  test('clicking the x icon in the input should clear all selections', () => {
    const clearIcon = screen.getByRole('button')
    userEvent.click(clearIcon)
  })

  test('typing in the input should provide an option to create a new element', async () => {
    const input = screen.getByRole('combobox')
    userEvent.type(input, 'New Option')

    const createOption = await screen.findByText(/New Option/i)
    expect(createOption).toBeInTheDocument()
  })
})
