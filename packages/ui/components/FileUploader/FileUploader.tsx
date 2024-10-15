import { nanoid } from 'nanoid'
import { forwardRef, useRef, useImperativeHandle } from 'react'

type Props = {
  handleUpload: (files: File[]) => void
  showGuide?: boolean
  label?: string
  showUploadModal: VoidFunction
  error?: boolean
}

const FileUploader = forwardRef<HTMLInputElement, Props>((props, ref) => {
  const compID = nanoid(10)
  const internalUploaderRef = useRef<HTMLInputElement>(null)

  // use ref provided by parent component if available
  useImperativeHandle(ref, () => internalUploaderRef.current!)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    if (files.length > 0) {
      props.handleUpload(files)
      if (internalUploaderRef.current) {
        internalUploaderRef.current.value = '' // Reset file input
      }
    }
  }
  return (
    <>
      <label
        htmlFor={props.showGuide ? '' : `filepicker-${compID}`}
        className={`relative flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed dark:bg-gray-700  dark:hover:border-gray-500 ${!props.error ? 'border-gray-300 bg-gray-50  hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-800' : 'border-red-300 bg-red-50 hover:bg-red-100 dark:border-red-600 dark:hover:border-red-500 dark:hover:bg-gray-800'}`}
        onClick={e => {
          if (props.showGuide) {
            e.preventDefault()
            props.showUploadModal()
          }
        }}
      >
        <div
          className="flex items-center justify-center gap-2 p-4"
          style={{ flexDirection: props.label ? 'column' : 'row' }}
        >
          <svg
            className="h-7 w-7 text-gray-500 dark:text-gray-400"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 16"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
            />
          </svg>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            <span className="font-semibold">{props.label ?? 'Click to upload files'}</span>
          </p>
        </div>
        <input
          id={`filepicker-${compID}`}
          type="file"
          onChange={handleFileChange}
          className="hidden"
          accept="image/*, *.HEIC"
          multiple
          ref={internalUploaderRef}
          onClick={e => {
            e.stopPropagation()
          }}
        />
      </label>
    </>
  )
})

export default FileUploader
