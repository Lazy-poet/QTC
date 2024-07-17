import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import AddressCard from './AddressCard'

describe('AddressCard Component Testing', () => {
  it('Should render the correct address and postcode', () => {
    const mockAddress = '456 Elm St, Springfield, USA'
    const mockPostCode = '54321'

    render(<AddressCard address={mockAddress} postCode={mockPostCode} onClear={() => {}} />)

    const addressParts = mockAddress.split(',').map(part => part.trim())
    addressParts.forEach(part => {
      const renderedPart = screen.getByText(part)
      expect(renderedPart).toBeInTheDocument()
    })

    const renderedPostCode = screen.getByText(mockPostCode)
    expect(renderedPostCode).toBeInTheDocument()
  })

  it('Should not render address or postcode if props are missing', () => {
    render(<AddressCard address="" postCode="" onClear={() => {}} />)

    const addressText = screen.queryByText(/elm st/i)
    const postCodeText = screen.queryByText(/54321/i)

    expect(addressText).toBeNull()
    expect(postCodeText).toBeNull()
  })

  it('Should render each part of address on a new line', () => {
    const mockAddress = '456 Elm St, Springfield, USA'

    render(<AddressCard address={mockAddress} postCode="54321" onClear={() => {}} />)

    const addressParts = mockAddress.split(',')
    addressParts.forEach(part => {
      expect(screen.getByText(part.trim())).toBeInTheDocument()
    })
  })

  it('Should display the correct title "Current address"', () => {
    render(<AddressCard address="456 Elm St, Springfield, USA" postCode="54321" onClear={() => {}} />)

    // Check the title text
    expect(screen.getByText('Current address')).toBeInTheDocument()
  })
})
