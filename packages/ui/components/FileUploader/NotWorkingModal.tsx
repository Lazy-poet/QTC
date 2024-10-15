import { useRef } from 'react'
import BaseModal from '../Modal/BaseModal'
import QrCode from '../QrCode/QrCode'

type Props = {
  show: boolean
  onClose: VoidFunction
  QRLink: string
}
const ModalBody = (props: { QRLink: string }) => {
  return (
    <div className="flex w-full gap-10 p-2">
      <ol className="max-w-md list-inside list-decimal space-y-1 text-gray-500 dark:text-gray-400">
        <li>Open the camera app on your mobile device.</li>
        <li>Point your phone to this screen to capture your unique QR code.</li>
        <li>
          Your listing will automatically continue on your phone.{' '}
          <span className="font-semibold text-gray-900 dark:text-white">
            We&apos;ve saved your progress so you won&apos;t lose a thing!
          </span>
        </li>
      </ol>
      <QrCode value={props.QRLink} />
    </div>
  )
}
const NotWorkingModal = (props: Props) => {
  return (
    <div className="hidden lg:block">
      <BaseModal
        size={'default'}
        title={'Not working?'}
        body={<ModalBody QRLink={props.QRLink} />}
        show={props.show}
        confirmBtnLabel="Close"
        onClose={props.onClose}
      />
    </div>
  )
}

export default NotWorkingModal
