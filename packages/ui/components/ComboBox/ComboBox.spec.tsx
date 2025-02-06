import { render, screen, fireEvent } from '@testing-library/react'
import ComboBox from './ComboBox'

// Mock ResizeObserver globally
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe('Combobox Component Test Cases', () => {
  it('applies success or error class based on props', () => {
    render(
      <ComboBox
        error
        name={''}
        id={''}
        value={''}
        options={[]}
        onChange={function onChange(value: string): void {
          throw new Error('Function not implemented.')
        }}
        onCreate={function onCreate(query: string): void {
          throw new Error('Function not implemented.')
        }}
      />
    )

    const comboboxElement = screen.getAllByTestId('combobox-select-main')[0]
    expect(comboboxElement).toHaveClass('error') // Test for error state
  })

  it('prevents interaction when readOnly is true', () => {
    render(
      <ComboBox
        readOnly
        name={''}
        id={''}
        value={''}
        options={[]}
        onChange={function onChange(value: string): void {
          throw new Error('Function not implemented.')
        }}
        onCreate={function onCreate(query: string): void {
          throw new Error('Function not implemented.')
        }}
      />
    )

    const comboboxButton = screen.getByRole('combobox')
    fireEvent.click(comboboxButton)

    expect(screen.queryByText('Option 1')).not.toBeInTheDocument()
  })

  it('triggers onFocus and onBlur callbacks', () => {
    const onFocus = jest.fn()
    const onBlur = jest.fn()

    render(
      <ComboBox
        onFocus={onFocus}
        onBlur={onBlur}
        name={''}
        id={''}
        value={''}
        options={[]}
        onChange={function onChange(value: string): void {
          throw new Error('Function not implemented.')
        }}
        onCreate={function onCreate(query: string): void {
          throw new Error('Function not implemented.')
        }}
      />
    )

    const comboboxButton = screen.getByRole('combobox')

    fireEvent.focus(comboboxButton)
    expect(onFocus).toHaveBeenCalledTimes(1)

    fireEvent.blur(comboboxButton)
    expect(onBlur).toHaveBeenCalledTimes(1)
  })
  it('renders placeholder text when no option is selected', () => {
    render(
      <ComboBox
        readOnly={false}
        placeholder="Select an option"
        name={''}
        id={''}
        value={''}
        options={[]}
        onChange={function onChange(value: string): void {
          throw new Error('Function not implemented.')
        }}
        onCreate={function onCreate(query: string): void {
          throw new Error('Function not implemented.')
        }}
      />
    )

    const comboboxButton = screen.getByRole('combobox')

    expect(comboboxButton).toHaveTextContent('Select an option')
  })
  it('renders the component correctly', () => {
    render(
      <ComboBox
        name="test"
        id="test-id"
        value="option1"
        options={[
          { label: 'Option 1', value: 'option1' },
          { label: 'Option 2', value: 'option2' },
        ]}
        onChange={jest.fn()}
        onCreate={jest.fn()}
      />
    )

    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })
  it('applies error class when error is true', () => {
    render(
      <ComboBox
        name="test"
        id="test-id"
        value=""
        options={[{ label: 'Option 1', value: 'option1' }]}
        onChange={jest.fn()}
        onCreate={jest.fn()}
        error
      />
    )

    expect(screen.getByTestId('combobox-select-main')).toHaveClass('error')
  })
  it('applies success class when success is true', () => {
    render(
      <ComboBox
        name="test"
        id="test-id"
        value="option1"
        options={[{ label: 'Option 1', value: 'option1' }]}
        onChange={jest.fn()}
        onCreate={jest.fn()}
        success
      />
    )

    expect(screen.getByTestId('combobox-select-main')).toHaveClass('success')
  })
})
