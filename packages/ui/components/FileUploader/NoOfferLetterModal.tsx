import BaseModal from '../Modal/BaseModal'

type Props = {
  show: boolean
  onClose: VoidFunction
}
const ModalBody = () => {
  return (
    <div className="flex w-full flex-col gap-5 p-2">
      <ul className="list-inside list-disc space-y-3   text-gray-500 dark:text-gray-400">
        <li>
          <span className="inline font-semibold">Contact your lender: </span>
          Call your lender&apos;s customer service department and request a copy of the offer letter or certificate that
          shows the tax deduction amount.
        </li>
        <li>
          <span className="inline font-semibold">Provide your information: </span>
          Be prepared to provide your name, account number, and loan details to help the lender locate the necessary
          documents.
        </li>
        <li>
          <span className="inline font-semibold">Request the document: </span>
          Clearly state that you need a copy of the offer letter or certificate to reclaim your tax.
        </li>
        <li>
          <span className="inline font-semibold">Follow up if necessary: </span>
          If you don&apos;t receive the document within a reasonable timeframe, follow up with the lender to inquire
          about its status.
        </li>
      </ul>
      <p className="font-semibold">
        Once you have obtained the required document, you can continue with your PPI claim application and upload the
        document to our system.
      </p>
    </div>
  )
}
const NoOfferLetterModal = (props: Props) => {
  return (
    <>
      <BaseModal
        size={'default'}
        title={"If you don't have a copy of your offer letter or certificate, please follow these steps:"}
        body={<ModalBody />}
        show={props.show}
        confirmBtnLabel="Close"
        onClose={props.onClose}
      />
    </>
  )
}

export default NoOfferLetterModal
