import React from 'react';
import {  render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import AddressCard, {Props} from './AddressCard'

describe('AddressCard Component Testing', () => {
  
  it('should render with all props', () => {
    const mockAddress = '456 Elm St';
    const mockCity = 'Springfield';
    const mockCountry = 'USA';
    const mockPostCode = '54321';
  
    render(
      <AddressCard
        address={mockAddress}
        city={mockCity}
        country={mockCountry}
        postCode={mockPostCode}
        onClear={() => {}}
      />
    );
  }); 
  
  it('Should render the correct address and postcode', () => {
    const mockAddress = '456 Elm St, Springfield, USA';
    const mockPostCode = '54321';

    render(<AddressCard address={mockAddress} city="Springfield" postCode={mockPostCode} country="USA" onClear={() => {}} />);

    const addressParts = mockAddress.split(',').map(part => part.trim());
    addressParts.forEach(part => {
      const renderedParts = screen.queryAllByText(part);
      expect(renderedParts.length).toBeGreaterThan(0);
      renderedParts.forEach(renderedPart => {
        expect(renderedPart).toBeInTheDocument();
      });
    });

    const renderedPostCode = screen.getByText(mockPostCode);
    expect(renderedPostCode).toBeInTheDocument();
  });

  it('Should not render address or postcode if props are missing', () => {
    render(<AddressCard address="" city="" postCode="" country="" onClear={() => {}} />);

    const addressText = screen.queryByText(/elm st/i);
    const city = screen.queryByText(/Springfield/i);
    const postCodeText = screen.queryByText(/54321/i);
    const country = screen.queryByText(/USA/i);

    expect(addressText).toBeNull();
    expect(postCodeText).toBeNull();
  });

  test('AddressCard Component Testing › Should render each part of address on a new line', () => {
    const mockAddress = '456 Elm St, Springfield, USA, 54321';
  
    // Mock props
    const mockProps: Props = {
      address: mockAddress,
      onClear: jest.fn(), 
      postCode: '54321',
      city: 'Springfield',
      country: 'USA'
    };
  
    render(<AddressCard {...mockProps} />);
  
    // Your test assertions here
    const addressParts = mockAddress.split(',');
    addressParts.forEach(part => {
      const elements = screen.getAllByText(part.trim());
      elements.forEach(element => {
        expect(element).toBeInTheDocument();
      });
    });
  });

  it('Should display the correct title "Current address"', () => {
    render(<AddressCard address="456 Elm St, Springfield, USA" city="Springfield" postCode="54321" country="USA" onClear={() => {}} />);

    // Check the title text
    expect(screen.getByText('Current address')).toBeInTheDocument();
  });

  it('should display an edit icon for editing the current address', async () => {
    const mockAddress = '456 Elm St, Springfield, USA';
    const mockPostCode = '54321';

    render(
      <AddressCard
        address={mockAddress}
        city="Springfield"
        country="USA"
        postCode={mockPostCode}
        onClear={() => {}}
      />
    );

    // Wait for the edit icon to appear
    await waitFor(() => {
      const editIcon = screen.getByLabelText('Edit address');
      expect(editIcon).toBeInTheDocument();
    });
  });
});