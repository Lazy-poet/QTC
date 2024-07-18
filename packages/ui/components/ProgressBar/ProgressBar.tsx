export type Props = {
  /**
   * Integer value indicating progress of the bar (in percent)
   */
  value: number
  /**
   * Function called when the back button is clicked
   */
  goToPrevStep: VoidFunction
  /**
   * Boolean value indicating whether to hide the bar or not
   */
  hide?: boolean
}

const ProgressBar = ({ hide, value, goToPrevStep }: Props) => {
  const clampValue = () => {
    return Math.min(100, Math.max(0, value))
  }
  return (
    <div className="mx-auto mt-5 w-full text-center lg:mt-10" data-testid="progress-bar">
      {!hide && (
        <>
          <div className="mb-1 flex items-center justify-between">
            <button
              className="inline-flex items-center text-sm font-medium text-gray-900 underline dark:text-white"
              onClick={goToPrevStep}
            >
              <svg className="h-5 w-4" fill="currentColor" viewBox="5 0 15 20" xmlns="http://www.w3.org/2000/svg">
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
              Go back
            </button>

            <span className="ml-auto text-sm font-medium text-gray-900 dark:text-white">{clampValue()}% completed</span>
          </div>
          <div className="my-4 h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 md:my-5" role="progressbar">
            <div
              className="h-2.5 rounded-full bg-green-500 transition-all duration-500"
              style={{ width: `${clampValue()}%` }}
            ></div>
          </div>
        </>
      )}
    </div>
  )
}

export default ProgressBar
