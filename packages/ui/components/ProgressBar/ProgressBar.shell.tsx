
const ProgressBarShell = () => {
  return (
    <div className="w-full mt-5 mx-auto text-center lg:mt-10">
        <>
          <div className="flex justify-between items-center mb-1">
            <button
              className="inline-flex items-center text-sm font-medium underline text-gray-900 dark:text-white "
            >
<span className={'w-10 h-2 bg-gray-200 dark:bg-gray-700 rounded-full'} />
            </button>

            <span className="text-sm font-medium text-gray-900 dark:text-white ml-auto">
              <span className={'w-10 h-2 block bg-gray-200 dark:bg-gray-700 rounded-full'}>{" "}</span>
            </span>
          </div>
          <div className="my-4 md:my-5 w-full h-2.5 bg-gray-200 rounded-full dark:bg-gray-700">
            <div
              className="bg-green-500 h-2.5 rounded-full transition-all duration-500"
              style={{width: '0%'}}
            ></div>
          </div>
        </>
    </div>
  );
};

export default ProgressBarShell;
