import { useEffect, useRef } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { THEME, useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import { useSystemValues } from '@/contexts/ValueContext'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import { toast } from 'sonner'
import { STEP, ToastError } from '@qtc-repo/common/constants'

const Signature = () => {
  const canvasRef = useRef<SignatureCanvas>(null)
  // const [checkboxes, setCheckboxes] = useState({
  //     terms: false,
  //     privacy: false,
  //     consent: false
  // });
  const { theme } = useThemeContext()

  const { userData, firstEvents, handleFormChange, setStepValid } = useSystemValues()

  const clear = () => {
    if (!userData.signatureData) return
    // @ts-expect-error
    canvasRef.current.clear()
    handleFormChange('signatureData', '')
  }

  const trim = async () => {
    let data_url = canvasRef.current!.toDataURL('image/png')
    if (theme === THEME.DARK) {
      data_url = await convertToGrayScaleOrBlack(data_url, 'black')
    }
    handleFormChange('signatureData', data_url)
  }
  const convertToGrayScaleOrBlack = async (dataUrl: string, convertTo: 'gray' | 'black'): Promise<string> => {
    const img = new Image()
    img.src = dataUrl
    return new Promise(resolve => {
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height

        const ctx = canvas.getContext('2d')
        ctx!.filter =
          convertTo === 'gray'
            ? 'grayscale(100%) contrast(0%) brightness(100%)'
            : 'grayscale(100%) invert(100%) brightness(0%)'
        ctx!.drawImage(img, 0, 0)
        const url = canvas.toDataURL('image/png')
        resolve(url)
      }
    })
  }
  const sig_loaded = useRef<boolean>(false)
  useEffect(() => {
    const signatureData = userData.signatureData
    setStepValid(prev => ({ ...prev, [STEP.SIGNATURE]: !!signatureData }))
    if (signatureData && !sig_loaded.current) {
      ;(async () => {
        const dataUrl = await convertToGrayScaleOrBlack(signatureData, theme === THEME.DARK ? 'gray' : 'black')
        canvasRef.current!.fromDataURL(dataUrl)
      })()
    }
    // eslint-disable-next-line
  }, [theme, userData.signatureData])

  useEffect(() => {
    if (!firstEvents.signatureData && userData.signatureData) {
      toast.dismiss(ToastError.SIGNATURE)
    }
  }, [firstEvents, userData.signatureData])

  return (
    <div>
      <div
        className={`form-group mt-6 ${firstEvents.signatureData ? '' : userData.signatureData ? 'success' : 'error'}`}
      >
        <label htmlFor="first-name" className="mb-2 block text-lg font-bold text-gray-900 dark:text-white">
          Please draw your signature below
        </label>

        <div className="w-full rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-600 dark:bg-gray-700">
          <div
            className={` rounded-t-lg dark:bg-gray-800  ${
              firstEvents.signatureData || userData.signatureData ? 'bg-[#F9FAFB] ' : 'bg-red-50 '
            } relative`}
          >
            <div
              className={`pointer-events-none absolute bottom-1/4 left-1/2 h-[1px] w-11/12 -translate-x-1/2 -translate-y-1/2 transform rounded-lg bg-gray-700 dark:bg-gray-400`}
            />
            <SignatureCanvas
              ref={canvasRef}
              canvasProps={{
                className: 'w-full h-[200px] md:h-[220px]',
              }}
              clearOnResize={false}
              {...(theme === THEME.DARK && { penColor: 'gray' })}
              onEnd={() => trim()}
            />
          </div>

          <div className="flex items-center justify-between gap-2 border-t px-3 py-2 dark:border-gray-600">
            <p className="truncate text-gray-900 dark:text-gray-400">
              <strong>Name:</strong> {userData.firstName} {userData.lastName}
            </p>
            <button
              onClick={e => {
                e.preventDefault()
                clear()
              }}
              className="darkring-gray-700 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="icon icon-tabler icon-tabler-backspace"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                strokeWidth="1"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                <path d="M20 6a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-11l-5 -5a1.5 1.5 0 0 1 0 -2l5 -5z"></path>
                <path d="M12 10l4 4m0 -4l-4 4"></path>
              </svg>
              CLEAR
            </button>
          </div>
        </div>
        {firstEvents.signatureData || userData.signatureData ? (
          <InputHelper text='Please ensure your signature is accurate. You can start again by pressing "Clear"' />
        ) : (
          <InputHelper text="Please sign in the box above" error />
        )}
      </div>
      {/* <div className="p-5 my-5 border-gray-300 bg-gray-50 dark:border-gray-500 dark:bg-gray-800 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          What are you signing;
        </h2>
        <ul className="space-y-5 list-disc list-inside text-gray-500 dark:text-gray-400">
          <li>
            <span className="inline font-semibold">
              <span
                className="hover:underline cursor-pointer"
                onClick={() => openPdf("authorise_agent_64-8.pdf")}
              >
                64-8
              </span>{" "}
              Authorising Agent Form:{" "}
            </span>
            Appoints us as your Tax Agent and allows HMRC to discuss and
            disclose information with us relating to your tax claim and records
          </li>
          <li>
            <span className="inline font-semibold">
              {" "}
              <span
                className="hover:underline cursor-pointer"
                onClick={() => openPdf("R40M2022.pdf")}
              >
                R40
              </span>{" "}
              Claim for repayment of tax deducted from PPI:{" "}
            </span>
            This is the claim form we will be submitting on your behalf and
            includes our appointment as your nominee
          </li>
        </ul>
      </div> */}

      {/* <div className="flex items-center">
        <input
          id="terms-checkbox"
          type="checkbox"
          value=""
          checked={checkboxes.terms}
          className={`w-4 h-4 text-blue-600 bg-gray-100 ${
            !firstEvents.signatureTermsChecked && !checkboxes.terms
              ? "border-red-600 "
              : "border-gray-300 dark:border-gray-600"
          } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
          onChange={(e) =>
            setCheckboxes({ ...checkboxes, terms: e.target.checked })
          }
        />
        <label
          htmlFor="terms-checkbox"
          className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          I have read and accept the{" "}
          <a
            href="#"
            className="text-blue-600 dark:text-blue-500 hover:underline"
            onClick={(e) => {
              e.preventDefault();
              openPdf("signature-terms.pdf");
            }}
          >
            Terms and Conditions
          </a>
          .
        </label>
      </div> */}
      {/* <div className="flex items-center mt-3">
        <input
          id="policy-checkbox"
          type="checkbox"
          value=""
          checked={checkboxes.privacy}
          className={`w-4 h-4 text-blue-600 bg-gray-100 ${
            !firstEvents.signatureTermsChecked && !checkboxes.privacy
              ? "border-red-600"
              : "border-gray-300 dark:border-gray-600"
          } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
          onChange={(e) =>
            setCheckboxes({ ...checkboxes, privacy: e.target.checked })
          }
        />
        <label
          htmlFor="policy-checkbox"
          className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          I have read and acknowledge the{" "}
          <a
            href="#"
            className="text-blue-600 dark:text-blue-500 hover:underline"
            onClick={(e) => {
              e.preventDefault();
              openPdf("privacy-policy.pdf");
            }}
          >
            Privacy Policy
          </a>
          .
        </label>
      </div> */}
    </div>
  )
}

export default Signature
