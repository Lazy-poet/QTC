import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom/'
import ProgressBar, { Props } from './ProgressBar'

describe('ProgressBar Component Testing', () => {
  const mockGoToPrevStep = jest.fn()

  it('Renders with provided value and does not hide when hide prop is false', () => {
    const props: Props = {
      value: 50,
      goToPrevStep: mockGoToPrevStep,
      hide: false,
    }

    const { getByTestId, getByText } = render(<ProgressBar {...props} />)

    const progressBarElement = getByTestId('progress-bar')
    expect(progressBarElement).toBeInTheDocument()

    const backButton = getByText('Back')
    expect(backButton).toBeInTheDocument()

    fireEvent.click(backButton)
    expect(mockGoToPrevStep).toHaveBeenCalledTimes(1)
  })

  it('Clamps value to between 0 and 100', () => {
    const props: Props = {
      value: 120,
      goToPrevStep: mockGoToPrevStep,
      hide: false,
    }

    const { container } = render(<ProgressBar {...props} />)

    const innerProgressBar = container.querySelector('#progressbar')

    expect(innerProgressBar).toHaveStyle('width: 100%')
  })
  it('Clamps value to 0 when negative value is provided', () => {
    const props: Props = {
      value: -10,
      goToPrevStep: mockGoToPrevStep,
      hide: false,
    }
    const { container } = render(<ProgressBar {...props} />)

    const innerProgressBar = container.querySelector('#progressbar')

    expect(innerProgressBar).toHaveStyle('width: 0%')
  })
  it('Renders with minimum value (0%)', () => {
    const props: Props = {
      value: 0,
      goToPrevStep: mockGoToPrevStep,
      hide: false,
    }

    const { container } = render(<ProgressBar {...props} />)

    const innerProgressBar = container.querySelector('#progressbar')

    expect(innerProgressBar).toHaveStyle('width: 0%')
  })

  it('should display a button which can be used to navigate back', () => {
    const defaultProps: Props = {
      value: 50,
      goToPrevStep: jest.fn(),
      hide: false,
    }
    render(<ProgressBar {...defaultProps} />)

    const backButton = screen.getByRole('button')
    expect(backButton).toBeInTheDocument()

    fireEvent.click(backButton)
    expect(defaultProps.goToPrevStep).toHaveBeenCalled()
  })
})
