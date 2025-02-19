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
  uploadPath: string
  previewURL: string
}

const Gallery = ({ files, handleUploads, onFileDelete, error, id }: Props) => {
  const [showUploadModal, setShowUploadModal] = useState(false)
  const fileUploaderRef = useRef<HTMLInputElement>(null)

  const handleUpload = useCallback(
    (newFiles: File[]) => {
      const newFileObjs = newFiles.map(file => {
        const previewURL = URL.createObjectURL(file)
        return {
          id: previewURL,
          file,
          uploading: true,
          previewURL,
          uploadPath: '',
        }
      })
      handleUploads([...newFileObjs])
    },
    [handleUploads]
  )

  const handleDelete = (file: FileObject) => {
    if (!file.uploadPath) URL.revokeObjectURL(file.previewURL)
    onFileDelete(file.uploadPath)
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
              label="Click to upload more"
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
            <UploadModal
              onConfirm={() => {
                setShowUploadModal(false)
                setTimeout(() => {
                  clickDomBtn(emptyUploaderId)
                }, 100)
              }}
              open={showUploadModal}
              onOpenChange={val => setShowUploadModal(val)}
            />
            <FileUploader
              ref={fileUploaderRef}
              id={emptyUploaderId}
              handleUpload={handleUpload}
              showUploadModal={() => setShowUploadModal(true)}
              showGuide
              label="Click to upload your offer letter"
              error={error}
            />
          </div>
          <InputHelper>
            <NoOfferLetterModal trigger={<LinkText text=" Don't have your offer letter?" asTrigger />} />
          </InputHelper>
        </div>
      )}
      {/* {/* */}
    </div>
  )
}

export default Gallery
