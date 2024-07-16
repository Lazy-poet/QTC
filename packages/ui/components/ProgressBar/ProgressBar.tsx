export type Props = {
  /**
   * Integer value indicating progress of the bar (in percent)
   */
  value: number;
  /**
   * Function called when the back button is clicked
   */
  goToPrevStep: VoidFunction;
  /**
   * Boolean value indicating whether to hide the bar or not
   */
  hide?: boolean;
};

const ProgressBar = ({ hide, value, goToPrevStep }: Props) => {
  const clampValue = () => {
    return Math.min(100, Math.max(0, value));
  };
  return (
    <div className="w-full mt-5 mx-auto text-center lg:mt-10" data-testid="progress-bar">
      {!hide && (
        <>
          <div className="flex justify-between items-center mb-1">
            <button
              className="inline-flex items-center text-sm font-medium underline text-gray-900 dark:text-white"
              onClick={goToPrevStep}
            >
              <svg
                className="w-4 h-5"
                fill="currentColor"
                viewBox="5 0 15 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
              Go back
            </button>

            <span className="text-sm font-medium text-gray-900 dark:text-white ml-auto">
              {clampValue()}% completed
            </span>
          </div>
          <div className="my-4 md:my-5 w-full h-2.5 bg-gray-200 rounded-full dark:bg-gray-700">
            <div
              className="bg-green-500 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${clampValue()}%` }}
            ></div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProgressBar;
