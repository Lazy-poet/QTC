import { STEP } from "@qtc-repo/common/constants";
import {Card, CardContent, CardHeader, CardTitle} from "../shadcn/card";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "../shadcn/table";

type Props = {
  /**
   * An array of objects, each object which properties `key`, which is the row's label, and `value`, which is the value of the row. The step property specifies which page to jump to on click of the edit button
   */
  rows: { key: string; value: string; step: STEP }[];
  /**
   *
   * @param field the row on which the edit button is clicked
   * @returns void
   * function called on click of the edit button
   */
  onEdit: (field: Props["rows"][number]) => void;
};
const UserDetailsTable = ({ rows, onEdit }: Props) => {
  return (
        <Card>
            <CardHeader>
                <CardTitle className={'text-lg'}>Your details</CardTitle>
            </CardHeader>
            <CardContent>
                <Table className={'hidden table:table'}>
                    <TableBody>
                        {rows.map((row) => {
                            return (
                                <TableRow
                                    key={`${row.key}`}
                                >
                                    <TableHead
                                        scope="row"
                                        className="font-medium "
                                    >
                                        {row.key}
                                    </TableHead>
                                    <TableCell className="truncate">{row.value}</TableCell>
                                    <TableCell className="ext-center">
                                        <a
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onEdit(row);
                                            }}
                                            className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block"
                                        >
                                            Edit
                                        </a>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
                <MobileUserDetails rows={rows} onEdit={onEdit} />
            </CardContent>
        </Card>
  );
};

const MobileUserDetails = ({ rows, onEdit }: Props) => {
  return (
    <Table className={"table:hidden"}>
      <TableBody>
          {rows.map((row, index) => {
            return (
              <TableRow>
                  <TableCell>
                      <div className="font-medium text-muted-foreground">{row.key}</div>
                      <div className="text-sm  md:inline truncate">
                          {row.value}
                      </div>
                  </TableCell>
                  <TableCell>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      onEdit(row);
                    }}
                    className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block"
                  >
                    Edit
                  </a>
                  </TableCell>

              </TableRow>
            );
          })}
      </TableBody>
    </Table>
  );
};

export default UserDetailsTable;
