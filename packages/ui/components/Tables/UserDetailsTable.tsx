import { STEP } from '@qtc-repo/common/constants'
import { Card, CardContent, CardHeader, CardTitle } from '../shadcn/card'
import { Table, TableBody, TableCell, TableHead, TableRow } from '../shadcn/table'
import { Button } from '../shadcn/button'
import { ReactNode } from 'react'

export type Props = {
  /**
   * An array of objects, each object which properties `key`, which is the row's label, and `value`, which is the value of the row. The step property specifies which page to jump to on click of the edit button
   */
  rows: { key: string; value: ReactNode; step: STEP; error?: boolean }[]
  /**
   *
   * @param field the row on which the edit button is clicked
   * @returns void
   * function called on click of the edit button
   */
  onEdit: (field: Props['rows'][number]) => void
}
const UserDetailsTable = ({ rows, onEdit }: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className={'text-lg'}>Your details</CardTitle>
      </CardHeader>
      <CardContent>
        <Table className={'hidden table:table'}>
          <TableBody>
            {rows.map(row => {
              return (
                <TableRow
                  key={`${row.key}`}
                  className={`${row?.error ? 'bg-red-50 text-red-600 hover:bg-red-50  dark:bg-gray-900/40 dark:text-red-500' : 'xyz-sss'}`}
                >
                  <TableHead
                    scope="row"
                    className={`${row?.error ? 'text-red-600  dark:text-red-500' : 'text-gray-900 dark:text-white'}`}
                  >
                    {row.key}
                  </TableHead>
                  <TableCell
                    className={`${row?.error ? 'text-red-600  dark:text-red-500' : ''}  max-w-[30ch] truncate`}
                  >
                    {row.value}
                  </TableCell>
                  <TableCell className="w-0 p-0 px-2">
                    <Button variant="ghost" className="h-8" type="button">
                      <a
                        onClick={e => {
                          e.preventDefault()
                          onEdit(row)
                        }}
                        className={`cursor-pointer font-medium  text-blue-600 hover:underline dark:text-blue-500`}
                      >
                        Edit
                      </a>
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
        <MobileUserDetails rows={rows} onEdit={onEdit} />
      </CardContent>
    </Card>
  )
}

export const MobileUserDetails = ({ rows, onEdit }: Props) => {
  return (
    <Table className={'table:hidden'}>
      <TableBody>
        {rows.map(row => {
          return (
            <TableRow key={row.key}>
              <TableCell>
                <div className="font-medium text-gray-900 dark:text-white">{row.key}</div>
                <div className="max-w-[27ch]  truncate text-sm sm:max-w-[250px] md:inline">{row.value}</div>
              </TableCell>
              <TableCell>
                <a
                  onClick={e => {
                    e.preventDefault()
                    onEdit(row)
                  }}
                  className="block cursor-pointer text-center font-medium text-blue-600 hover:underline dark:text-blue-500"
                >
                  Edit
                </a>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

export default UserDetailsTable
