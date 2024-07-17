const TypographyTable = () => {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400 rtl:text-right">
        <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-700 dark:text-gray-400">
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
            <th scope="col" className="px-6 py-3 text-xl font-bold text-white">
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
          <tr className="border-b odd:bg-white even:bg-gray-50 dark:border-gray-700 odd:dark:bg-gray-900 even:dark:bg-gray-800">
            <th scope="row" className="whitespace-nowrap px-6 py-4 text-6xl font-medium text-gray-900 dark:text-white	">
              Homepage h1
            </th>
            <td className="px-6 py-4">Dark </td>
            <td className="px-6 py-4">Desktop</td>
            <td className="px-6 py-4">Default</td>
            <td className="px-6 py-4">60px</td>
            <td className="px-6 py-4">text-white</td>
            <td className="px-6 py-4"> 800 </td>
          </tr>
          <tr className="border-b odd:bg-white even:bg-gray-50 dark:border-gray-700 odd:dark:bg-gray-900 even:dark:bg-gray-800">
            <th scope="row" className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
              Homepage h2
            </th>
            <td className="px-6 py-4">Dark </td>
            <td className="px-6 py-4">Desktop</td>
            <td className="px-6 py-4">Default</td>
            <td className="px-6 py-4">36px</td>
            <td className="px-6 py-4">text-white</td>
            <td className="px-6 py-4"> 800 </td>
          </tr>

          <tr className="border-b odd:bg-white even:bg-gray-50 dark:border-gray-700 odd:dark:bg-gray-900 even:dark:bg-gray-800">
            <th scope="row" className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
              Homepage subheader
            </th>
            <td className="px-6 py-4">Dark </td>
            <td className="px-6 py-4">Desktop</td>
            <td className="px-6 py-4">Default</td>
            <td className="px-6 py-4">20px</td>
            <td className="px-6 py-4">text-gray-400</td>
            <td className="px-6 py-4">400</td>
          </tr>

          <tr className="border-b odd:bg-white even:bg-gray-50 dark:border-gray-700 odd:dark:bg-gray-900 even:dark:bg-gray-800">
            <th scope="row" className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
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
  )
}
export default TypographyTable
