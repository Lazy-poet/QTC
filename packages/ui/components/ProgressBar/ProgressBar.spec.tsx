import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom/'
import ProgressBar, { Props } from './ProgressBar'
// Mock useRouter:
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      prefetch: () => null,
    }
  },
  useSearchParams() {
    return {
      prefetch: () => null,
    }
  },
  usePathname() {
    return {
      prefetch: () => null,
    }
  },
}))
describe('ProgressBar Component Testing', () => {
  it('Renders with provided value and does not hide when hide prop is false', () => {
    const props = {
      value: 50,
      hide: false,
      theme: 1,
    }

    const { getByTestId, getByText } = render(<ProgressBar {...props} />)

    const progressBarElement = getByTestId('progress-bar')
    expect(progressBarElement).toBeInTheDocument()
  })

  it('Clamps value to between 0 and 100', () => {
    const props: Props = {
      value: 120,
      hide: false,
      theme: 1,
    }

    const { container } = render(<ProgressBar {...props} />)

    const innerProgressBar = container.querySelector('#progressbar')

    expect(innerProgressBar).toHaveStyle('width: 100%')
  })
  it('Clamps value to 0 when negative value is provided', () => {
    const props: Props = {
      theme: 1,
      value: -10,
      hide: false,
    }
    const { container } = render(<ProgressBar {...props} />)

    const innerProgressBar = container.querySelector('#progressbar')

    expect(innerProgressBar).toHaveStyle('width: 0%')
  })
  it('Renders with minimum value (0%)', () => {
    const props: Props = {
      theme: 1,
      value: 0,
      hide: false,
    }

    const { container } = render(<ProgressBar {...props} />)

    const innerProgressBar = container.querySelector('#progressbar')

    expect(innerProgressBar).toHaveStyle('width: 0%')
  })
})
