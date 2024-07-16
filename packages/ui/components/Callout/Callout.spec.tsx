import React from 'react'
import { render } from '@testing-library/react'
import '@testing-library/jest-dom'
import Callout from './Callout'

describe('packages', () => {
  describe('ui', () => {
    it('should render with provided content', () => {
      const { getByTestId, getByText } = render(<Callout content={<p>Hello, World!</p>} />)

      const calloutElement = getByTestId('callout')
      expect(calloutElement).toBeInTheDocument()

      const innerContent = getByText('Hello, World!')
      expect(innerContent).toBeInTheDocument()
    })
    it('should render without crashing when the content is null', () => {
      const { getByTestId } = render(<Callout content={null} />)

      const calloutElement = getByTestId('callout')
      expect(calloutElement).toBeInTheDocument()
    })

    it('should render without crashing when the content is undefined ', () => {
      const { getByTestId } = render(<Callout content={undefined} />)

      const calloutElement = getByTestId('callout')
      expect(calloutElement).toBeInTheDocument()
    })
    it('should render without crashing when content is empty', () => {
      const { getByTestId } = render(<Callout content="" />)
      const calloutElement = getByTestId('callout')
      expect(calloutElement).toBeInTheDocument()
    })
  })
})
