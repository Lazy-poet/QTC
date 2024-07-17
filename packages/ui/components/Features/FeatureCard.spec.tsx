import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import FeatureCard, { FeatureCardProps } from './FeatureCard'
import Image from 'next/image'

jest.mock('next/image', () => (props: any) => <img {...props} alt="" />)

describe('FeatureCard Component Testing', () => {
  const defaultProps: FeatureCardProps = {
    href: 'https://example.com',
    image: '/path/to/image.jpg',
  }

  it('Should applies the correct styles', () => {
    render(<FeatureCard {...defaultProps} />)

    const anchorElement = screen.getByRole('link')

    expect(anchorElement).toHaveClass(
      'block py-12 px-8 text-center bg-gray-50 rounded dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
    )
  })

  it('Should displays the correct aria-label', () => {
    render(<FeatureCard {...defaultProps} />)

    const anchorElement = screen.getByRole('link')
    expect(anchorElement).toHaveAttribute('aria-label', `Link to ${defaultProps.href}`)
  })
  it('Does not render image if image prop is missing', () => {
    const props: FeatureCardProps = {
      href: 'https://example.com',
      image: '',
    }
    render(<FeatureCard {...props} />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
  it('Does not render link if href is missing', () => {
    const props: FeatureCardProps = {
      href: '',
      image: '/path/to/image.jpg',
    }
    render(<FeatureCard {...props} />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
