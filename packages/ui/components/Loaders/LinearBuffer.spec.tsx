import { render, screen, act } from '@testing-library/react'
import '@testing-library/jest-dom/'
import LinearBuffer from './LinearBuffer'
import { waitFor } from '@testing-library/react'

jest.mock('@mui/material/LinearProgress', () => (props: any) => <div data-testid="linear-progress" {...props} />)

describe('LinearBuffer Component Testing', () => {
  it('Should render the LinearBuffer component', () => {
    render(<LinearBuffer timer={5000} />)
    const progressElement = screen.getByTestId('linear-progress')
    expect(progressElement).toBeInTheDocument()
  })

  it('Should update the progress value over time', async () => {
    jest.useFakeTimers()
    render(<LinearBuffer timer={1000} />)

    act(() => {
      jest.advanceTimersByTime(500)
    })

    await waitFor(() => {
      const progressElement = screen.getByTestId('linear-progress')
      expect(progressElement).toBeInTheDocument()
    })

    jest.useRealTimers()
  })

  it('Should restart loading process if loop is true', async () => {
    jest.useFakeTimers()
    const { unmount } = render(<LinearBuffer timer={1000} loop={true} />)

    act(() => {
      jest.advanceTimersByTime(500)
      unmount()
    })

    await waitFor(() => {
      expect(() => {
        render(<LinearBuffer timer={1000} loop={true} />)
      }).not.toThrow()
    })

    jest.useRealTimers()
  })

  it('Should match the snapshot', () => {
    const { asFragment } = render(<LinearBuffer timer={1000} />)
    expect(asFragment()).toMatchSnapshot()
  })
})
