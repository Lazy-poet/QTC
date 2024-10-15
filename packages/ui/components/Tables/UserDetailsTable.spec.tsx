import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import UserDetailsTable from './UserDetailsTable'
import { STEP } from '@qtc-repo/common/constants'

describe('UserDetailsTable Component Testing', () => {
  const rows = [
    { key: 'Name', value: 'John Doe', step: STEP.CONTACT },
    { key: 'Email', value: 'john.doe@example.com', step: STEP.CONTACT },
  ]
  const onEdit = jest.fn()

  const renderComponent = () => {
    render(<UserDetailsTable rows={rows} onEdit={onEdit} />)
  }

  it('Should render table with rows and values', () => {
    renderComponent()

    // Check for rows and values
    rows.forEach(row => {
      expect(screen.getAllByText(row.key)[0]).toBeInTheDocument()
      expect(screen.getAllByText(row.value)[0]).toBeInTheDocument()
    })
  })

  it('Should call onEdit with correct row data when Edit button is clicked', () => {
    renderComponent()

    // Click Edit button for the first row
    const editButtons = screen.getAllByText('Edit')
    fireEvent.click(editButtons[0])

    expect(onEdit).toHaveBeenCalledWith(rows[0])
  })

  it('Should call onEdit with correct row data when Edit link is clicked in MobileUserDetails', () => {
    renderComponent()

    // Click Edit link for the first row in mobile view
    const editLinks = screen.getAllByText('Edit')
    fireEvent.click(editLinks[0])

    expect(onEdit).toHaveBeenCalledWith(rows[0])
  })
})
