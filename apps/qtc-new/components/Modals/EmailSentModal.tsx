import BaseModal from '@qtc-repo/ui/components/Modal/BaseModal'
import { useSystemValues } from '@/contexts/ValueContext'
import { useRouter } from 'next/router'

const ModalBody = <div className={'space-y-4'}></div>

const EmailSentModal = () => {
  const { fileURL, setFileURL } = useSystemValues()
  const router = useRouter()
  return (
    <BaseModal
      size={'lg'}
      title={''}
      body={ModalBody}
      show
      onClose={() => {
        setFileURL(null)
        delete router.query['open-pdf']
        void router.push({ pathname: router.pathname, query: router.query })
      }}
    />
  )
}

export default EmailSentModal
