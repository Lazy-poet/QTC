import React from 'react'
import { render, screen, within } from '@testing-library/react'
import '@testing-library/jest-dom';
import TypographyTable from './TypographyTable'

describe('TypographyTable Component Testing', () => {
  it('Should render the TypographyTable component with correct headers', () => {
    render(<TypographyTable />)

    const headers = screen.getAllByRole('columnheader')

    expect(headers).toHaveLength(7)
    expect(headers[0]).toHaveTextContent('Component')
    expect(headers[1]).toHaveTextContent('Theme')
    expect(headers[2]).toHaveTextContent('Device')
    expect(headers[3]).toHaveTextContent('State')
    expect(headers[4]).toHaveTextContent('Font Size(px)')
    expect(headers[5]).toHaveTextContent('Color')
    expect(headers[6]).toHaveTextContent('Font weight')
  })
})

  