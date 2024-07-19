import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import PdfDownload from './PdfDownload'

describe('PdfDownload Component Testing', () => {
  it('Should apply responsive styles correctly', () => {
    const { container } = render(
      <PdfDownload filename="sample" href="http://example.com/sample.pdf" pages={10} size="5MB" />
    )

    const component = container.querySelector('div')

    expect(component).toHaveClass('my-2.5')
    expect(component).toHaveClass('mt-10')
    expect(component).toHaveClass('mb-8')
  })

  it('Should match the snapshot when rendered', () => {
    const { asFragment } = render(
      <PdfDownload filename="sample" href="http://example.com/sample.pdf" pages={10} size="5MB" />
    )
    expect(asFragment()).toMatchSnapshot()
  })

  it('Should render the correct PDF details', () => {
    render(<PdfDownload filename="sample" href="http://example.com/sample.pdf" pages={10} size="5MB" />)

    expect(screen.getByText(/sample/i)).toBeInTheDocument()
    expect(screen.getByText(/10 Pages/i)).toBeInTheDocument()
    expect(screen.getByText(/5MB/i)).toBeInTheDocument()
  })
  it('Should handle long filenames without layout issues', () => {
    const longFilename = 'this-is-a-very-long-filename-that-should-be-handled-correctly.pdf'
    const { getByText } = render(
      <PdfDownload filename={longFilename} href="http://example.com/sample.pdf" pages={10} size="5MB" />
    )

    expect(getByText(/this-is-a-very-long-filename/i)).toBeInTheDocument()
  })
})
