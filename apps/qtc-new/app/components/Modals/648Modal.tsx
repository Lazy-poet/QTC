import React from 'react'
import BaseModal from '@qtc-repo/ui/components/Modal/BaseModal'
import { useSystemValues } from '@/contexts/ValueContext'
import { useRouter } from 'next/router'
import { PDFTYPE } from '@qtc-repo/common/constants'
import Image from 'next/image'
import Page1 from '@/public/images/64-8_1.png'
import Page2 from '@/public/images/64-8_2.png'
import Page3 from '@/public/images/64-8_3.png'

const ModalBody = (
  <div className={'space-y-4'}>
    <Image src={Page1} alt={''} />
    <Image src={Page2} alt={''} />
    <Image src={Page3} alt={''} />
  </div>
)
const AuthorizeAgentModal = () => {
  const { fileURL, setFileURL } = useSystemValues()
  const router = useRouter()
  return (
    <BaseModal
      size={'lg'}
      title={''}
      body={ModalBody}
      show={fileURL === PDFTYPE.AUTHORIZE_AGENT_648}
      onClose={() => {
        setFileURL(null)
        // delete router.query['open-pdf']
        // void router.push({ pathname: router.pathname, query: router.query })
      }}
    />
  )
}

export default AuthorizeAgentModal
