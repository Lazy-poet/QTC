import { useCallback, useRef, useState } from 'react'
import FileUploader from './FileUploader'
import UploadModal from './UploadModal'
import Preview from './Preview'
import InputHelper from '../Form/InputHelper'
import LinkText from '../LinkText/LinkText'
import Divider from '../Divider/Divider'
import NotWorkingModal from './NotWorkingModal'
import QrCode from '../QrCode/QrCode'
import NoOfferLetterModal from './NoOfferLetterModal'
import { useClaimLogicContext } from 'qtc-new/contexts/ClaimLogicContext'
import { clickDomBtn } from '@qtc-repo/common/utils'

type Props = {
  handleUploads: (newFiles: FileObject[]) => void
  onFileDelete: (url: string) => void
  files: FileObject[]
  error?: boolean
  id: string
}

export type FileObject = {
  id?: string
  file: File | null
  uploading: boolean
  uploadURL: string
  previewURL: string
}

const Gallery = ({ files, handleUploads, onFileDelete, error, id }: Props) => {
  const [showNotWorkingModal, setShowNotWorkingModal] = useState(false)
  const [showNoOfferLetterModal, setShowNoOfferLetterModal] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const fileUploaderRef = useRef<HTMLInputElement>(null)
  const { QRLink } = useClaimLogicContext()

  const handleUpload = useCallback(
    (newFiles: File[]) => {
      const newFileObjs = newFiles.map(file => {
        const previewURL = URL.createObjectURL(file)
        return {
          id: previewURL,
          file,
          uploading: true,
          previewURL,
          uploadURL: '',
        }
      })
      handleUploads([...newFileObjs])
    },
    [handleUploads]
  )

  const handleDelete = (file: FileObject) => {
    if (!file.uploadURL) URL.revokeObjectURL(file.previewURL)
    onFileDelete(file.uploadURL || file.previewURL)
  }
  const emptyUploaderId = id + '-filepicker-empty-uploader'
  const nonEmptyUploaderId = id + '-filepicker-nonempty-uploader'
  return (
    <div className="col-span-2 flex w-full flex-col gap-5 pr-2">
      {files.length ? (
        <div className="grid w-full grid-cols-[repeat(auto-fill,_minmax(210px,_1fr))] gap-5">
          <div className="relative h-48 w-full rounded-full bg-gray-200">
            <FileUploader
              ref={fileUploaderRef}
              id={nonEmptyUploaderId}
              handleUpload={handleUpload}
              showUploadModal={() => setShowUploadModal(true)}
              label="Click to upload more files"
            />
          </div>
          {files.map(file => (
            <Preview
              url={file.previewURL}
              onDelete={() => handleDelete(file)}
              key={file.previewURL}
              loading={file.uploading}
            />
          ))}
        </div>
      ) : (
        <div className="w-full">
          <div className="relative h-[60px] w-full">
            <FileUploader
              ref={fileUploaderRef}
              id={emptyUploaderId}
              handleUpload={handleUpload}
              showUploadModal={() => setShowUploadModal(true)}
              showGuide
              error={error}
            />
          </div>
          <InputHelper>
            <LinkText text=" Don't have your offer letter?" onClick={() => setShowNoOfferLetterModal(true)} />
          </InputHelper>
        </div>
      )}
      {/* {/* */}
      <div className="hidden lg:block">
        <Divider>
          <strong>OR</strong>
        </Divider>
      </div>
      <div className="hidden flex-col gap-6 lg:flex ">
        <div className="flex flex-col rounded-lg border border-gray-200 bg-gray-50 p-5 shadow dark:border-gray-700 dark:bg-gray-700">
          <span className="mb-3 block text-base text-green-500 sm:text-lg">
            <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-600 p-1">
              <svg
                className="h-3 w-3 text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 16 12"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5.917 5.724 10.5 15 1.5"
                />
              </svg>
            </span>
            Your claim details have been saved!
          </span>
          <div className="flex flex-col lg:flex-row">
            <div className="mr-10 flex flex-col leading-normal">
              <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Continue on your phone
              </h5>
              <p className="mb-3 text-lg font-normal text-gray-700 dark:text-gray-400 lg:mb-0">
                For a fast and easy way to take the best photos scan the QR code. Your claim will automatically resume
                on your phone.{' '}
                <span className="mt-2 block font-bold">
                  <LinkText text={'Not working?'} onClick={() => setShowNotWorkingModal(true)} />
                </span>
              </p>
            </div>
            <QrCode value={QRLink} />
          </div>
        </div>
      </div>
      <NotWorkingModal show={showNotWorkingModal} onClose={() => setShowNotWorkingModal(false)} QRLink={QRLink} />
      <NoOfferLetterModal show={showNoOfferLetterModal} onClose={() => setShowNoOfferLetterModal(false)} />
      <UploadModal
        show={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onConfirm={() => {
          setShowUploadModal(false)
          setTimeout(() => {
            console.log('BUTTON CLICK DETECTED. SHOULD OPEN FILE SYSTEM')
            clickDomBtn(emptyUploaderId)
          }, 100)
        }}
      />
    </div>
  )
}

export default Gallery
