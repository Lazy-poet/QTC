import { Modal } from '../Modal/Modal'
import SampleImg from '@qtc-repo/assets/images/sample-doc.png'
import Image from 'next/image'

type Props = {
  onConfirm: VoidFunction
  open: boolean
  onOpenChange: (val: boolean) => void
}
const ModalBody = () => {
  return (
    <div className="flex w-full flex-col gap-5 p-2">
      <Image src={SampleImg} alt="" />
      <ul className="space-y-4 text-left text-gray-500 dark:text-gray-400">
        <li className="flex items-center space-x-3 rtl:space-x-reverse">
          <svg
            className="h-3.5 w-3.5 flex-shrink-0 text-green-500 dark:text-green-400"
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
          <span>
            Take <span className="font-semibold text-gray-900 dark:text-white">crisp and clear photos</span> with all{' '}
            <span className="font-semibold text-gray-900 dark:text-white">four corners showing</span>
          </span>
        </li>
        <li className="flex items-center space-x-3 rtl:space-x-reverse">
          <svg
            className="h-3.5 w-3.5 flex-shrink-0 text-green-500 dark:text-green-400"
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
          <span>
            Take the photo in a <span className="font-semibold text-gray-900 dark:text-white">well lit </span>
          </span>
          &nbsp;room
        </li>
        <li className="flex items-center space-x-3 rtl:space-x-reverse">
          <svg
            className="h-3.5 w-3.5 flex-shrink-0 text-green-500 dark:text-green-400"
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
          <span>
            Make sure{' '}
            <span className="font-semibold text-gray-900 dark:text-white">
              the details on each document are clearly visible
            </span>
          </span>
        </li>
      </ul>
    </div>
  )
}
const UploadModal = (props: Props) => {
  return (
    <>
      <Modal
        size={'default'}
        title={'Add Photos'}
        body={<ModalBody />}
        open={props.open}
        onOpenChange={props.onOpenChange}
        confirmBtnClass="w-full py-3 h-fit font-semibold text-base"
        confirmBtnLabel="Click to upload or take photos"
        onConfirm={props.onConfirm}
      />
    </>
  )
}

export default UploadModal
