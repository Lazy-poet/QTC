import BaseModal from '@qtc-repo/ui/components/Modal/BaseModal'
import { useSystemValues } from '@/contexts/ValueContext'
import { useRouter } from 'next/router'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import { PDFTYPE } from '@qtc-repo/common/constants'

const ModalBody = (
  <div className={'space-y-4'}>
    <h2 className={'font-semibold'}>
      The following Terms of Engagement apply to services provided by Quick Tax Claims Limited, a private limited
      company registered under the laws of England and Wales with Company Number 14377745 and registered office at
      Woolwich House, 61 Mosley Street, Manchester, England, M2 3HZ (hereafter, &ldquo;Quick Tax Claims&rdquo;,
      &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;).
    </h2>
    <h2 className="font-semibold uppercase">
      PLEASE READ THIS DOCUMENT CAREFULLY BEFORE USING OUR SERVICES. BY USING, ACCESSING, UPLOADING OR DOWNLOADING ANY
      INFORMATION TO OR FROM US OR OUR WEBSITE, YOU AGREE TO BE BOUND BY THE TERMS OF ENGAGEMENT SET FORTH BELOW. IF YOU
      DO NOT WISH TO BE BOUND BY THESE TERMS OF ENGAGEMENT, YOU ARE ADVISED NOT TO CONTINUE USING OUR SERVICES ANY
      LONGER.
    </h2>

    <ol className={'list-inside list-decimal space-y-4 text-gray-500 dark:text-gray-400'}>
      <li>
        <span className={'font-bold uppercase'}>Our Services</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            We will make a preliminary assessment of the information provided by you, and subject to these Terms of
            Engagement, prepare the required documentation for your claim for an overpayment of tax to secure a tax
            rebate from HMRC on your behalf.
          </li>
          <li>
            Where applicable, we will generate the claim form using the given information for HMRC&apos;s convenience in
            processing your claim. Please note HMRC reserves the right to check for overpayments of tax and conduct a
            full review of your previous four tax years irrespective of the documentation provided by you or us.
          </li>
          <li>
            While we will use our best endeavours to process the information as provided by you and/or request
            additional information from you, we retain the right to cease or indefinitely suspend acting on your behalf
            at any time if, in our judgment, continuing to provide you with our services may jeopardise our standing. In
            the event of such a decision, no commissions will be charged for any services rendered up to that point.
          </li>
          <li>
            We do not undertake audits or seek third-party verification for any information you have provided to us.
          </li>
          <li>
            You acknowledge and accept that we cannot and do not guarantee that any claim submitted to HMRC on your
            behalf will be accepted and/or successful.
          </li>
          <li>
            Our commission is only due and payable in the event that a potential claim for tax refund exists and is
            subsequently authorised by HMRC. We do not charge any commission when our tax refund claim made on your
            behalf to HMRC is unsuccessful for any reason.
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Your Obligations</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            You are responsible for ensuring that all information and declarations provided to Quick Tax Claims are
            truthful, accurate, and correct. It is crucial to acknowledge that HMRC will hold you entirely responsible
            and liable for any inaccuracies in the information provided.
          </li>
          <li>
            You must disclose to Quick Tax Claims your status as a non-taxpayer or taxpayer, along with any outstanding
            debts owed to HMRC. Quick Tax Claims cannot be aware of this information inherently and shall not be held
            liable for any inaccuracies that we may reasonably require.
          </li>
          <li>
            You agree to cooperate fully with Quick Tax Claims at all times, providing any and all information
            reasonably required by us.
          </li>
          <li>
            In the event that HMRC determines the information provided to secure a tax refund is incorrect, you are
            obligated to repay any refunded tax. In such a case, Quick Tax Claims retains the right to charge a
            commission for the services provided.
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Our Professional Obligations</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            We will observe the standards for HMRC agents as set out in their Feb 2016 publication and updated Jan 2018.
          </li>
          <li>
            When you make a claim with us, it is a general claim for an overpayment of tax and not a claim for a
            specific expense.
          </li>
          <li>
            We may recover any tax you have overpaid in the tax years stated on the claim form. Overpayments of tax can
            arise from many factors including, but not limited to: (a) not having the correct expenses in your tax code;
            (b) being put on an incorrect tax code or any other coding errors; (c) being taxed when your income was
            below the tax-free personal allowance; and (d) being emergency-taxed in a new job.
          </li>
          <li>We will usually submit your claim to HMRC in a timely manner according to business circumstances.</li>
          <li>
            We may remove, amend or expand any parts of your claim before submitting it to HMRC if we become aware of
            any inaccuracies or request further information as part of our due diligence and investigations into your
            claim.
          </li>
          <li>
            We may contact you about making any adjustments to any claim forms before or after we submit them to HMRC.
          </li>
          <li>
            Where HMRC requests further information from you in order to process your claim, we may help you in our sole
            discretion, however, you remain ultimately responsible for the information provided to HMRC on your behalf.
          </li>
          <li>
            You acknowledge that the timescale to process your claim can vary. We aim to resolve claims as per the
            timescales provided by HMRC of 6-8 weeks, however, on some occasions, this may extend to 24 months. We are
            not responsible for the delays to your claim caused by HMRC. For the most accurate estimate, please use the
            &lsquo;Where&apos;s My Reply&rsquo; tool on the HMRC website. You can access this here:{' '}
            <LinkText
              text={'https://www.gov.uk/guidance/check-when-you-can-expect- a-reply-from-hmrc.'}
              href={'https://www.gov.uk/guidance/check-when-you-can-expect- a-reply-from-hmrc.'}
            />
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Tax Rebate and Commissions</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            By signing the Declaration to Act in favour of Quick Tax Claims or any representative of our choice, you
            unconditionally and irrevocably instruct HMRC to release, assign, and repay to Quick Tax Claims or any
            representative of our choice any eligible tax refunds or rebates.
          </li>
          <li>
            Where any tax rebate is sent directly to you by HMRC without explicit approval or authority of Quick Tax
            Claims or our selected representative, you agree to promptly pay us our agreed commission within 7 days of
            receiving the rebate. In the event of failure to make payment within the stipulated 7-day period, we reserve
            the right to pursue all legal means for the recovery of our commission. Where applicable, you agree that we
            may deduct the relevant sum from any future payment due to you.
          </li>
          <li>
            We never charge any upfront fees, and our entitlement to a commission is contingent upon the successful
            release of payment.
          </li>
          <li>
            Our commission of 48%, inclusive of all charges, is payable only in the event of a successful payment
            release. For example, if a refund of £100.00 is received, the commission charged at 48% would be £48.00. The
            customer would receive £52.00. If no payment is released, you are not obligated to pay us anything.
          </li>
          <li>
            You agree and acknowledge that our commission will be deducted directly from the rebate received from HMRC.
            The remaining balance (less any unpaid sums owed by you to us) will be repaid to your nominated bank
            account, details of which we will request from you, or by cheque, or by any other means we specify to you in
            writing. If we pay you by cheque, the cheque will be made payable to the person who generated the rebate and
            will be mailed to the address provided during the application process.
          </li>
          <li>
            You acknowledge and agree that we may in our sole discretion choose the appropriate method for any payment
            we are making to you, whilst acknowledging that we may not make certain payment methods available. In
            particular, we may require that we make payments in excess of a certain amount via bank transfer only. We
            may agree to split such payment into a number of lower-value payments but may charge you and you agree to
            pay us a fee for us doing so.
          </li>
          <li>
            If, after a period of 6 months, an issued cheque remains uncashed or your Anti-money laundering check is
            still outstanding due to your failure to provide the relevant documents, we reserve the right to cancel the
            cheque. Additionally, we may be entitled to retain all monies received from HMRC and dispose of them as we
            deem fit.
          </li>
          <li>
            In the event that you require a further cheque to be issued, we reserve the right to charge a commission of
            £20 for this service.
          </li>
          <li>
            If any portion of the tax rebate obtained is utilised by HMRC to offset any other tax liability you may
            have, our commission will be calculated based on the total amount of the tax rebate generated, not solely on
            the amount repaid and received by us.
          </li>
          <li>
            If you have submitted a claim for an overpayment of tax, either directly or through another entity, and HMRC
            issues a rebate to us due to the claim we have made on your behalf, we retain the right to charge a
            commission for the work undertaken. The commission will remain consistent with the terms mentioned above,
            and in any situation where a refund is generated by HMRC during the validity of our authority for you, the
            full commission of 48%, inclusive of all charges, will be applicable.
          </li>
          <li>
            Upon receipt of payment from HMRC, we will initiate our anti-money laundering checks. Upon successful
            completion of these checks, we will process the payment to you for the remaining balance, net of our
            commissions. This process will be completed within 14 days of receiving payment from HMRC.
          </li>
          <li>
            In the event that HMRC initiates inquiries into your claim, we will not be involved in these communications
            or responsible for responding to such inquiries. Dealing with and responding to HMRC&apos;s enquiries falls
            outside the scope of our services. We will not take any action in response to such enquiries without prior
            written instructions from you.
          </li>
          <li>
            Any correspondence received from HMRC after the completion of your claim is your responsibility to act on or
            contact us.
          </li>
          <li>
            In the event that HMRC contacts us after a refund has been made to advise of an error, we will forward all
            correspondence to you. It becomes your responsibility to communicate with HMRC and return any incorrectly
            paid refund to them. In such instances, you acknowledge that you will not be entitled to a refund for our
            charges.
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Limitation of liability</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            Our liability for services provided by us is specifically limited to the amount of the tax rebate issued to
            you by HMRC. Under no circumstances will Quick Tax Claims or any of its directors, shareholders, employees
            and agents be liable for any incidental, consequential, or indirect damages, regardless of whether such
            liability is based on a breach of contract, tort, strict liability or otherwise, including, but not limited
            to, loss of profit, loss of time, loss of business opportunities, inconvenience or interruption of business,
            damage to goodwill or reputation, and costs of cover and the like arising out of the use or inability to use
            the service/ information provided by us, or any delay in the processing of such information or services.
            This includes but is not limited to situations where there is any failure or delay in the performance of any
            of the obligations under these Terms of Engagement that is caused by events outside our reasonable control
            (such as force majeure events or any outages or delays suffered by HMRC).
          </li>
          <li>
            Notwithstanding the above, nothing under these Terms of Engagement will limit or exclude any liabilities
            that may not be excluded under applicable law. In such a case, our total liability to you arising out of or
            in connection with these Terms of Engagement shall be limited to an amount equivalent to 100% of the
            commission paid or payable by you in the preceding twelve months from the date the claim first arose.
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Indemnity</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            You agree to indemnify, defend and hold harmless Quick Tax Claims, its officers, directors, employees,
            agents, licensors, consultants, representatives and agents from and against all losses, damages, suits,
            judgments, costs and expenses (including litigation costs and reasonable attorneys&apos; fees) arising out
            of or in connection with (i) your use of or inability to use our services (ii) your violation of any
            provision of these Terms of Engagement or your violation of any rights of a third party, or (iii) your
            violation of any applicable laws, rules or regulations.
          </li>
          <li>
            Quick Tax Claims reserves the right, at its own cost, to assume the exclusive defence and control of any
            matter otherwise subject to indemnification by you, in which event you will offer complete cooperation with
            Quick Tax Claims in asserting any available defences.
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Grievance redressal</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            We consistently strive to deliver exceptional service. However, if you ever become dissatisfied with our
            service, we are dedicated to resolving your complaint promptly.
          </li>
          <li>To register a complaint, please contact us via email at info@quicktaxclaims.co.uk</li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Data protection</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            In the course of providing our services, we collect, process and store certain personal data in accordance
            with the applicable data protection laws including GDPR and UK Data Protection Act 2018, and in line with
            our Privacy Policy. By agreeing to these Terms of Engagement, you consent to such collection, processing and
            storage of your personal data by us.
          </li>
          <li>
            In particular, you acknowledge that whilst we are a controller in respect of personal data we collect from
            you, we may, in providing services to you, share your data with third-party processors. Where this is the
            case we impose contractual obligations on service providers to ensure they can only use your personal
            information to provide services to us and to you.
          </li>
          <li>
            To ensure compliance with applicable anti-money laundering laws, we may undertake a soft credit check
            against your name from time to time. A record of the check may be retained by us, with no adverse effect on
            your credit rating. By agreeing to these Terms of Engagement, you consent to such credit check by us and
            agree that certain personal data provided by you (such as your name and home address) may be checked against
            applicable databases, public or otherwise.
          </li>
          <li>
            With your informed consent (opt-in), we may send you periodic emails and/or other messages for our internal
            marketing and promotional purposes. We take all reasonable measures to ensure that our marketing
            communications are compliant with the applicable data protection laws including GDPR.
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>Cancellation policy</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            If you are engaging our services online, you have a 14-day period from the commencement of service during
            which you may change your mind and cancel the contract for the services. If you choose to cancel after this
            initial 14-day period, a cancellation fee of £100 will be applicable.
          </li>
          <li>
            If HMRC has offered a refund for any reason before your cancellation, the full commission of 48%, inclusive
            of all charges, will be payable to us by you.
          </li>
        </ul>
      </li>
      <li>
        <span className={'font-bold uppercase'}>General</span>
        <ul className={'ml-2 list-inside list-[lower-alpha] space-y-2'}>
          <li>
            These Terms of Engagement shall be governed by and construed in accordance with the laws of England and
            Wales. All disputes as to the validity, execution, performance, interpretation or termination of this
            document will be submitted to the exclusive jurisdiction of the competent courts of Manchester. If any
            provision hereof is found to be invalid by a court of competent jurisdiction, such invalidity will not
            affect the enforceability of any other part or provision of this document.
          </li>
          <li>
            We reserve the right, power and authority to assign all or part of this Agreement or delegate any duties or
            obligations arising there under to a third party, voluntarily, involuntarily or by operation of law, with or
            without your express consent; provided, however, that no such assignment or delegation shall relieve us of
            our obligations or liabilities under this Agreement.
          </li>
          <li>
            We reserve the right to refrain from taking further action after the completion of your claim unless you
            have provided specific instructions in writing, and such instructions have been agreed upon by us.
          </li>
          <li>
            We reserve the right to modify these Terms of Engagement at any time with or without express notice. You
            agree to review this document periodically to be aware of such modifications. Your continued access or use
            of our services shall be deemed as a conclusive acceptance of such modified Terms of Engagement.
          </li>
        </ul>
      </li>
    </ol>
  </div>
)
const TermsModal = () => {
  const { fileURL, setFileURL } = useSystemValues()
  const router = useRouter()
  return (
    <BaseModal
      size={'lg'}
      title={'Terms of Engagement'}
      body={ModalBody}
      show={fileURL === PDFTYPE.TERMS_OF_ENGAGEMENT}
      onClose={() => {
        setFileURL(null)
        delete router.query['open-pdf']
        void router.push({ pathname: router.pathname, query: router.query })
      }}
    />
  )
}

export default TermsModal
