import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../shadcn/table'
import { MoreHorizontal } from 'lucide-react'

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../shadcn/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '../shadcn/dropdown-menu'
import { Button } from '../shadcn/button'
import AddMore from '../AddMore/AddMore'

type Props = {
  /**
   * An array of values to be used in the header cell for each column in the table
   */
  columns: string[]
  /**
   * an array of objects to be used in the table body. Every entry specified in the `columns` array should be present as a key in the object, alongside an extra key `id` which is a unique identifier for each row
   */
  rows: ({ id: string; error?: boolean } & { [K in Props['columns'][number]]: any })[]

  /**
   * row edit handler
   * @param id id of row to be edited
   */
  onEdit: (id: string) => void
  /**
   * row delete handler
   * @param id id of row to be deleted
   *
   */
  onDelete: (id: string) => void
  /**
   * handler function for adding new row to table
   */
  onAdd: () => void

  /**
   * value indicating if the last row in the table should be deletable
   */
  allowEmpty?: boolean
}
const ClaimTable = ({ rows, columns, onEdit, onDelete, onAdd, allowEmpty }: Props) => {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className={'text-lg'}>Your claim(s)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className={'bg-muted/50'}>
                {columns.concat('').map(col => (
                  <TableHead scope="col" key={col}>
                    {col}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(row => {
                return (
                  <TableRow
                    key={row.id}
                    className={`${row?.error ? 'bg-red-50 text-red-600 hover:bg-red-50 dark:bg-gray-900/40 dark:text-red-500 ' : ''}`}
                  >
                    {columns.map((col, index) => (
                      <TableCell
                        scope="row"
                        className={
                          index === 0
                            ? `max-w-24 overflow-hidden overflow-ellipsis whitespace-nowrap font-medium ${row?.error ? 'text-red-600 dark:text-red-500' : 'text-gray-900 dark:text-white'}`
                            : ''
                        }
                        key={`${row.id}-${row[col]}-${index}`}
                      >
                        {row[col]}
                      </TableCell>
                    ))}

                    <TableCell className={'w-5 p-0 px-2'}>
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button data-testid="menu-toggle-button" aria-haspopup="true" variant="ghost" className="h-8">
                            <MoreHorizontal className="w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => onEdit(row.id)}>Edit</DropdownMenuItem>
                          <DropdownMenuItem
                            disabled={rows.length === 1 && !allowEmpty}
                            onClick={() => onDelete(row.id)}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="justify-start gap-5 border-t p-4">
          <AddMore label="Add another" onClick={onAdd} />
        </CardFooter>
      </Card>
    </>
  )
}
export default ClaimTable
