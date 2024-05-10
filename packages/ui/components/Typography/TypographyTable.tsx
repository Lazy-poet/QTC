const TypographyTable = () => {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              Component
            </th>
            <th scope="col" className="px-6 py-3 ">
              Theme
            </th>
            <th scope="col" className="px-6 py-3 ">
              Device
            </th>
            <th scope="col" className="px-6 py-3">
              State
            </th>
            <th scope="col" className="px-6 py-3 text-white font-bold text-xl">
              Font Size(px)
            </th>
            <th scope="col" className="px-6 py-3">
              Color
            </th>
            <th scope="col" className="px-6 py-3">
              Font weight
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
            <th
              scope="row"
              className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white text-6xl	"
            >
              Homepage h1
            </th>
            <td className="px-6 py-4">Dark </td>
            <td className="px-6 py-4">Desktop</td>
            <td className="px-6 py-4">Default</td>
            <td className="px-6 py-4">60px</td>
            <td className="px-6 py-4">text-white</td>
            <td className="px-6 py-4"> 800 </td>
          </tr>
          <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
            <th
              scope="row"
              className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
            >
              Homepage h2
            </th>
            <td className="px-6 py-4">Dark </td>
            <td className="px-6 py-4">Desktop</td>
            <td className="px-6 py-4">Default</td>
            <td className="px-6 py-4">36px</td>
            <td className="px-6 py-4">text-white</td>
            <td className="px-6 py-4"> 800 </td>
          </tr>

          <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
            <th
              scope="row"
              className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
            >
              Homepage subheader
            </th>
            <td className="px-6 py-4">Dark </td>
            <td className="px-6 py-4">Desktop</td>
            <td className="px-6 py-4">Default</td>
            <td className="px-6 py-4">20px</td>
            <td className="px-6 py-4">text-gray-400</td>
            <td className="px-6 py-4">400</td>
          </tr>

          <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
            <th
              scope="row"
              className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
            >
              Homepage subheader
            </th>
            <td className="px-6 py-4">Dark </td>
            <td className="px-6 py-4">Desktop</td>
            <td className="px-6 py-4">Default</td>
            <td className="px-6 py-4">48px</td>
            <td className="px-6 py-4">text-white</td>
            <td className="px-6 py-4">800</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
export default TypographyTable;
