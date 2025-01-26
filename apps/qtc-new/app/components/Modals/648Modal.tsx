import Image from 'next/image'
import Page1 from '@/public/images/64-8_1.png'
import Page2 from '@/public/images/64-8_2.png'
import Page3 from '@/public/images/64-8_3.png'
import { Modal } from '@qtc-repo/ui/components/Modal/Modal'

const ModalBody = (
  <div className={'space-y-4'}>
    <Image src={Page1} alt={''} />
    <Image src={Page2} alt={''} />
    <Image src={Page3} alt={''} />
  </div>
)
const AuthorizeAgentModal = () => {
  return (
    <Modal
      size={'lg'}
      title={''}
      body={ModalBody}
      trigger={<span className="cursor-pointer hover:underline">64-8</span>}
    />
  )
}

export default AuthorizeAgentModal
