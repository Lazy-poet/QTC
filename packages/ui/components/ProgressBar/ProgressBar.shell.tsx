const ProgressBarShell = () => {
  return (
    <div className="mx-auto mt-5 w-full text-center lg:mt-10">
      <>
        <div className="mb-1 flex items-center justify-between">
          <button className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 underline dark:text-white ">
            <span className={'block h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700'}> </span>
            <span className={'h-3 w-24 rounded-full bg-gray-200 dark:bg-gray-700'} />
          </button>

          <span className="ml-auto text-sm font-medium text-gray-900 dark:text-white">
            <span className={'block h-7 w-7 rounded-full bg-gray-200 dark:bg-gray-700'}> </span>
          </span>
        </div>
        <div className="my-4 h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 md:my-5">
          <div className="h-2.5 rounded-full bg-green-500 transition-all duration-500" style={{ width: '0%' }}></div>
        </div>
      </>
    </div>
  )
}

export default ProgressBarShell
