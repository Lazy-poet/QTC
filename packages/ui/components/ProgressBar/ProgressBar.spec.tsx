import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom/'
import ProgressBar, { Props } from './ProgressBar'
import { THEME } from '@qtc-repo/common/contexts/ThemeContext'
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
  it('Tests dynamic import of ClerkAuth (does not show in tests)', () => {
    const props: Props = {
      value: 50,
      hide: false,
      theme: 1,
    }

    render(<ProgressBar {...props} />)
    const clerkAuthElement = screen.queryByText(/ClerkAuth/i)

    expect(clerkAuthElement).not.toBeInTheDocument()
  })
  test('hides progress bar when hide prop is true', () => {
    render(<ProgressBar value={50} hide theme={THEME.LIGHT} />)

    expect(screen.queryByRole('progressbar')).toBeNull()
  })
})
