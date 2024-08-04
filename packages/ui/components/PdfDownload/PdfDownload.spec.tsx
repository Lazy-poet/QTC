import { render, screen, within } from '@testing-library/react'
import PdfDownload from './PdfDownload'

// Mock props
const mockProps = {
  filename: 'Sample PDF',
  href: 'http://example.com/sample.pdf',
  pages: 10,
  size: '1.2 MB',
}

describe('PdfDownload Component', () => {
  beforeEach(() => {
    render(<PdfDownload {...mockProps} />)
  })

  test('should display a file icon', () => {
    const fileIcon = screen.getByRole('img', { hidden: true })
    expect(fileIcon).toBeInTheDocument()
  })

  test('should display the file name', () => {
    const fileName = screen.getByText(mockProps.filename)
    expect(fileName).toBeInTheDocument()
  })

  test('should display the number of pages', () => {
    const pagesSizeSection = screen.getByTestId('pages-size-section')
    const pagesText = within(pagesSizeSection).getByText(`${mockProps.pages} Pages`)
    expect(pagesText).toBeInTheDocument()
  })

  test('should display the file size', () => {
    const pagesSizeSection = screen.getByTestId('pages-size-section')
    const size = within(pagesSizeSection).getByText(mockProps.size)
    expect(size).toBeInTheDocument()
  })

  test('should display the filetype as PDF', () => {
    const pagesSizeSection = screen.getByTestId('pages-size-section')
    const size = within(pagesSizeSection).getByText('PDF')
    expect(size).toBeInTheDocument()
  })

  test('should display a download button which downloads the file', () => {
    const downloadButton = screen.getByRole('link')
    expect(downloadButton).toBeInTheDocument()
    expect(downloadButton).toHaveAttribute('href', mockProps.href)
    expect(downloadButton).toHaveAttribute('download', `${mockProps.filename}.pdf`)
  })
})
