import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption } from './table'

jest.mock('@qtc-repo/common/utils', () => ({
  cn: (...classNames: string[]) => classNames.join(' '),
}))

describe('Table Component', () => {
  describe('Table', () => {
    it('renders correctly with default styles', () => {
      render(
        <Table>
          <thead>
            <tr>
              <th>Header</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cell</td>
            </tr>
          </tbody>
        </Table>
      )
      const table = screen.getByRole('table')
      expect(table).toBeInTheDocument()
      expect(table).toHaveClass('w-full caption-bottom text-sm text-gray-500 dark:text-gray-400')
    })

    it('applies custom className', () => {
      render(
        <Table className="custom-table">
          <thead>
            <tr>
              <th>Header</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cell</td>
            </tr>
          </tbody>
        </Table>
      )
      const table = screen.getByRole('table')
      expect(table).toHaveClass('custom-table')
    })
  })

  describe('TableHeader', () => {
    it('renders correctly with default styles', () => {
      render(
        <TableHeader>
          <tr>
            <th>Header</th>
          </tr>
        </TableHeader>
      )
      const thead = screen.getByRole('rowgroup')
      expect(thead).toBeInTheDocument()
      expect(thead).toHaveClass('[&_tr]:border-b')
    })

    it('applies custom className', () => {
      render(
        <TableHeader className="custom-header">
          <tr>
            <th>Header</th>
          </tr>
        </TableHeader>
      )
      const thead = screen.getByRole('rowgroup')
      expect(thead).toHaveClass('custom-header')
    })
  })

  describe('TableBody', () => {
    it('renders correctly with default styles', () => {
      render(
        <TableBody>
          <tr>
            <td>Cell</td>
          </tr>
        </TableBody>
      )
      const tbody = screen.getByRole('rowgroup')
      expect(tbody).toBeInTheDocument()
      expect(tbody).toHaveClass('[&_tr:last-child]:border-0')
    })

    it('applies custom className', () => {
      render(
        <TableBody className="custom-body">
          <tr>
            <td>Cell</td>
          </tr>
        </TableBody>
      )
      const tbody = screen.getByRole('rowgroup')
      expect(tbody).toHaveClass('custom-body')
    })
  })

  describe('TableFooter', () => {
    it('renders correctly with default styles', () => {
      render(
        <TableFooter>
          <tr>
            <td>Footer</td>
          </tr>
        </TableFooter>
      )
      const tfoot = screen.getByRole('rowgroup')
      expect(tfoot).toBeInTheDocument()
      expect(tfoot).toHaveClass('bg-muted/50 border-t font-medium [&>tr]:last:border-b-0')
    })

    it('applies custom className', () => {
      render(
        <TableFooter className="custom-footer">
          <tr>
            <td>Footer</td>
          </tr>
        </TableFooter>
      )
      const tfoot = screen.getByRole('rowgroup')
      expect(tfoot).toHaveClass('custom-footer')
    })
  })

  describe('TableRow', () => {
    it('renders correctly with default styles', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Row</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )
      const tr = screen.getByRole('row')
      expect(tr).toBeInTheDocument()
      expect(tr).toHaveClass('hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors')
    })

    it('applies custom className', () => {
      render(
        <Table>
          <TableBody>
            <TableRow className="custom-row">
              <TableCell>Row</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )
      const tr = screen.getByRole('row')
      expect(tr).toHaveClass('custom-row')
    })
  })

  describe('TableHead', () => {
    it('renders correctly with default styles', () => {
      render(
        <Table>
          <TableHeader>
            <TableHead>Head</TableHead>
          </TableHeader>
        </Table>
      )
      const th = screen.getByRole('columnheader')
      expect(th).toBeInTheDocument()
      expect(th).toHaveClass(
        'text-gray-700 dark:text-gray-400 text-xs uppercase h-12 px-1 text-left align-middle font-bold [&:has([role=checkbox])]:pr-0'
      )
    })

    it('applies custom className', () => {
      render(
        <Table>
          <TableHeader>
            <TableHead className="custom-head">Head</TableHead>
          </TableHeader>
        </Table>
      )
      const th = screen.getByRole('columnheader')
      expect(th).toHaveClass('custom-head')
    })
  })

  describe('TableCell', () => {
    it('renders correctly with default styles', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )
      const td = screen.getByRole('cell')
      expect(td).toBeInTheDocument()
      expect(td).toHaveClass('p-4 px-1 align-middle [&:has([role=checkbox])]:pr-0')
    })

    it('applies custom className', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="custom-cell">Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )
      const td = screen.getByRole('cell')
      expect(td).toHaveClass('custom-cell')
    })
  })

  describe('TableCaption', () => {
    it('renders correctly with default styles', () => {
      render(
        <Table>
          <TableCaption>Caption</TableCaption>
        </Table>
      )
      const caption = screen.getByText('Caption')
      expect(caption).toBeInTheDocument()
      expect(caption).toHaveClass('text-muted-foreground mt-4 text-sm')
    })

    it('applies custom className', () => {
      render(
        <Table>
          <TableCaption className="custom-caption">Caption</TableCaption>
        </Table>
      )
      const caption = screen.getByText('Caption')
      expect(caption).toHaveClass('custom-caption')
    })
  })
})
