import { Modal } from '@qtc-repo/ui/components/Modal/Modal'
import Image from 'next/image'
import Page1 from '@/public/images/r40_1.png'
import Page2 from '@/public/images/r40_2.png'
import Page3 from '@/public/images/r40_3.png'
import Page4 from '@/public/images/r40_4.png'

const ModalBody = (
  <div className={'space-y-4'}>
    <Image src={Page1} alt={''} />
    <Image src={Page2} alt={''} />
    <Image src={Page3} alt={''} />
    <Image src={Page4} alt={''} />
  </div>
)
const R40Modal = () => {
  return (
    <Modal
      size={'lg'}
      title={''}
      body={ModalBody}
      trigger={<span className="cursor-pointer hover:underline">R40</span>}
    />
  )
}

export default R40Modal
