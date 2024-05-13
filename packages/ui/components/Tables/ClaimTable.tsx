import { Meatballs } from "../Dropdown/Dropdown";

type Props = {
  /**
   * An array of values to be used in the header cell for each column in the table
   */
  columns: string[];
  /**
   * an array of objects to be used in the table body. Every entry specified in the `columns` array should be present as a key in the object, alongside an extra key `id` which is a unique identifier for each row
   */
  rows: ({ id: string } & { [K in Props["columns"][number]]: any })[];
};
const ClaimTable = ({ rows, columns }: Props) => {
  return (
    <>
      <div className="relative overflow-x-auto hidden table:block">
        <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
          Your claim(s)
        </h3>
        <div className="relative overflow-x-auto w-full">
          <table className="w-full whitespace-nowrap text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
            <thead className="w-full text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400 text-center ">
              <tr>
                {columns.concat("").map((col) => (
                  <th scope="col" className="px-6 py-3 ">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => {
                return (
                  <tr
                    className={`border-b dark:border-gray-700 bg-white dark:bg-gray-800 text-center`}
                    key={row.id}
                    id={index + ""}
                  >
                    {columns.map((col, index) => {
                      return index === 0 ? (
                        <th
                          scope="row"
                          className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                        >
                          {row[col]}
                        </th>
                      ) : (
                        <td className="px-6 py-4 text-center">
                          <span
                            className="mx-auto rounded-lg focus:ring-primary-600 focus:border-primary-600 block text-base"
                            style={{
                              width: row[col].length + 2 + "ch",
                              minWidth: "2ch",
                            }}
                          >
                            {row[col]}
                          </span>
                        </td>
                      );
                    })}

                    <td className="px-6 py-4 text-center">
                      <Meatballs id={row.id} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <MobileClaimSection rows={rows} columns={columns} />
    </>
  );
};

const MobileClaimSection = ({ rows, columns }: Props) => {
  return (
    <div className={"block table:hidden"}>
      <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
        Your claim(s)
      </h3>
      <div className="grid gap-4 sm:gap-6">
        <dl className="border border-gray-200 rounded-lg dark:border-gray-700 bg-white dark:bg-gray-800">
          {rows.map((row, index) => {
            return (
              <div
                className={`relative py-4 ${
                  index === rows.length - 1 ? "" : " border-b "
                } dark:border-gray-700`}
                key={row.id}
              >
                {columns.map((col) => {
                  return (
                    <div className={" mb-4 sm:mb-5 px-6 "}>
                      <dt className="mb-2 font-medium text-gray-900 dark:text-white ">
                        {col}
                      </dt>
                      <dd className="leading-none text-gray-500 dark:text-gray-400">
                        {row[col]}
                      </dd>
                    </div>
                  );
                })}
                <div className={`absolute top-2 right-4`}>
                  <Meatballs id={row.id} />
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
};

export default ClaimTable;
