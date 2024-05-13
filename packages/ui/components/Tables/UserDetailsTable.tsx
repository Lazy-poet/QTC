import { STEP } from "@qtc-repo/common/constants";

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
    <>
      <div className={"hidden table:block"}>
        <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
          Your details
        </h3>
        <div className="relative">
          <table className="w-full whitespace-nowrap text-left text-gray-500 dark:text-gray-400">
            <tbody>
              {rows.map((row) => {
                return (
                  <tr
                    key={`${row.key}`}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 grid grid-cols-[150px_1fr_auto]"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      {row.key}
                    </th>
                    <td className="px-6 py-4 truncate">{row.value}</td>
                    <td className="px-6 py-4 text-center">
                      <a
                        onClick={(e) => {
                          e.preventDefault();
                          onEdit(row);
                        }}
                        className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block text-base"
                      >
                        Edit
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <MobileUserDetails rows={rows} onEdit={onEdit} />
    </>
  );
};

const MobileUserDetails = ({ rows, onEdit }: Props) => {
  return (
    <div className={"table:hidden"}>
      <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-2">
        Your details
      </h3>
      <div className="grid gap-4 sm:gap-6">
        <dl className="border border-gray-200 rounded-lg dark:border-gray-700 bg-white dark:bg-gray-800 max-w-[calc(100vw-40px)] sm:max-w-[calc(100vw-72px)]">
          {rows.map((row, index) => {
            return (
              <div
                className={`relative py-4 ${
                  index === rows.length - 1 ? "" : " border-b "
                } dark:border-gray-700`}
                key={row.key}
              >
                <div className={"px-6 "}>
                  <dt className="mb-2 font-medium text-gray-900 dark:text-white ">
                    {row.key}
                  </dt>
                  <dd className="leading-none text-gray-500 dark:text-gray-400 mx-w-5/6 truncate pr-6">
                    {row.value}
                  </dd>
                </div>
                <div className={`absolute top-1/2 -translate-y-1/2 right-4`}>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      onEdit(row);
                    }}
                    className="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline text-center block text-base"
                  >
                    Edit
                  </a>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
};

export default UserDetailsTable;
