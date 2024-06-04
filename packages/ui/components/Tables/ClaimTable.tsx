import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "../shadcn/table";
import {MoreHorizontal, PlusCircle} from "lucide-react"

import {Card, CardContent, CardFooter, CardHeader, CardTitle,} from "../shadcn/card"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "../shadcn/dropdown-menu"
import {Button} from "../shadcn/button";

type Props = {
  /**
   * An array of values to be used in the header cell for each column in the table
   */
  columns: string[];
  /**
   * an array of objects to be used in the table body. Every entry specified in the `columns` array should be present as a key in the object, alongside an extra key `id` which is a unique identifier for each row
   */
  rows: ({ id: string } & { [K in Props["columns"][number]]: any })[];

    /**
     * row edit handler
     */
  onEdit: () => void;
    /**
     * row delete handler
     * @param id id of row to be deleted
     *
     */
  onDelete: (id: string) => void;
    /**
     * handler function for adding new row to table
     */
  onAdd: () => void;

};
const ClaimTable = ({ rows, columns, onEdit, onDelete, onAdd }: Props) => {
  return (
      <>
          <Card>
              <CardHeader>
                  <CardTitle className={'text-lg'}>Your claim(s)</CardTitle>
              </CardHeader>
              <CardContent>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              {columns.concat("").map((col) => (
                                  <TableHead scope="col" key={col}>
                                      {col}
                                  </TableHead>
                              ))}
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {rows.map((row) => {
                              return (
                                  <TableRow
                                      key={row.id}
                                  >
                                      {columns.map((col, index) => (
                                              <TableCell
                                                  scope="row"
                                                  className={(index === 0 ? 'font-medium max-w-24 overflow-hidden whitespace-nowrap overflow-ellipsis' : index === 1  ? 'max-w-12' : '')}
                                                  key={`${row.id}-${row[col]}-${index}`}
                                              >
                                                  {row[col]}
                                              </TableCell>
                                          )
                                      )}

                                      <TableCell className={'text-right'}>
                                          <DropdownMenu>
                                              <DropdownMenuTrigger asChild>
                                                  <Button
                                                      aria-haspopup="true"
                                                      size="icon"
                                                      variant="ghost"
                                                      className={'justify-end w-fit '}
                                                  >
                                                      <MoreHorizontal className="h-4 w-4"/>
                                                      <span className="sr-only">Toggle menu</span>
                                                  </Button>
                                              </DropdownMenuTrigger>
                                              <DropdownMenuContent align="end">
                                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                  <DropdownMenuItem onClick={onEdit}>Edit</DropdownMenuItem>
                                                  <DropdownMenuItem onClick={() => onDelete(row.id)}>Delete</DropdownMenuItem>
                                              </DropdownMenuContent>
                                          </DropdownMenu>
                                      </TableCell>
                                  </TableRow>
                              );
                          })}
                      </TableBody>
                  </Table>
              </CardContent>
              <CardFooter className="justify-start border-t p-4">
                  <Button size="sm" variant="ghost" className="gap-1" onClick={event => {
                      event.preventDefault();
                      onAdd();
                  }}>
                      <PlusCircle className="h-3.5 w-3.5" />
                      Add another
                  </Button>
              </CardFooter>
          </Card>
    </>
  );
};
export default ClaimTable;
