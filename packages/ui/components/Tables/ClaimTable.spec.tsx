import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import ClaimTable from './ClaimTable'
import userEvent from '@testing-library/user-event'

describe('ClaimTable Component Testing', () => {
  const columns = ['Name', 'Value']
  const rows = [
    { id: '1', Name: 'Claim 1', Value: '100' },
    { id: '2', Name: 'Claim 2', Value: '200' },
  ]
  const onEdit = jest.fn()
  const onDelete = jest.fn()
  const onAdd = jest.fn()

  const renderComponent = () => {
    render(<ClaimTable columns={columns} rows={rows} onEdit={onEdit} onDelete={onDelete} onAdd={onAdd} />)
  }

  it('Should render table with columns and rows', () => {
    renderComponent()

    // Check for columns
    columns.forEach(column => {
      expect(screen.getByText(column)).toBeInTheDocument()
    })

    // Check for rows
    rows.forEach(row => {
      expect(screen.getByText(row.Name)).toBeInTheDocument()
      expect(screen.getByText(row.Value)).toBeInTheDocument()
    })
  })

  it('Should call onEdit when Edit button is clicked', async () => {
    renderComponent()

    // Open dropdown menu for the first row
    const dropdownButtons = screen.getAllByTestId('menu-toggle-button')

    await userEvent.click(dropdownButtons[0])

    // // Click Edit button
    const editButton = screen.getByText('Edit')
    fireEvent.click(editButton)

    expect(onEdit).toHaveBeenCalled()
  })

  it('Should call onDelete with correct id when Delete button is clicked', async () => {
    renderComponent()

    // Open dropdown menu for the first row
    const dropdownButtons = screen.getAllByRole('button', { name: /toggle menu/i })

    await userEvent.click(dropdownButtons[0])

    // Click Delete button
    const deleteButton = screen.getByText('Delete')
    fireEvent.click(deleteButton)

    expect(onDelete).toHaveBeenCalledWith(rows[0].id)
  })

  it('Should call onAdd when Add another button is clicked', () => {
    renderComponent()

    const addButton = screen.getByText('Add another')
    fireEvent.click(addButton)

    expect(onAdd).toHaveBeenCalled()
  })
})
