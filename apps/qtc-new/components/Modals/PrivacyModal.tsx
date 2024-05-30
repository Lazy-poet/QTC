import { useSystemValues } from '@/contexts/ValueContext'
import { useRouter } from 'next/router'
import BaseModal from '@qtc-repo/ui/components/Modal/BaseModal'
import { PDFTYPE } from '@qtc-repo/common/constants'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@qtc-repo/ui/components/shadcn/table'
import { Card, CardContent } from '@qtc-repo/ui/components/shadcn/card'

const PurposeDetailsData = [
  {
    purpose: 'Providing our services',
    details:
      'We will need your personal data to administer our services effectively and carry out our obligations arising from any contracts entered into between you and us. This may include passing your data to third parties such as our suppliers, business partners, contractors, agents or advisors (e.g. legal, financial, business or other advisors) who may assist us in generating the tax claim form and sending it to HMRC on your behalf. We only allow such third parties to handle your personal information if we are satisfied they take appropriate measures to protect your personal information. We also impose contractual obligations on such third parties to ensure they can only use your personal information to provide services to us and to you.',
    legalBasis: 'Contractual necessity (to enable us to perform our obligations and provide our services to you)',
  },
  {
    purpose: 'Improving our services',
    details:
      'We may collect your personal data to improve our services for purposes of internal training, quality control, research and development. We may also aggregate and/or anonymise your personal data for such purposes.',
    legalBasis: 'Legitimate interests (to allow us to improve our services)',
  },
  {
    purpose: 'Obtaining feedback',
    details:
      'We may occasionally contact you to request feedback on our services, as a part of our continuous research and development practices.',
    legalBasis: 'Legitimate interests (to enable us to gather feedback and improve products and services)',
  },
  {
    purpose: 'Ensuring relevance',
    details:
      'We may use your personal data to analyse how you use our website and to ensure that the services that we offer are tailored to your needs and interests. We may also aggregate and/or anonymise your personal data for such purposes.',
    legalBasis: 'Legitimate interests (to allow us to provide you with the content and services on the Website)',
  },
  {
    purpose: 'Marketing',
    details:
      'We may contact you by calls, texts and/or emails to provide the latest updates and offers on our services. Where required by law, we will ask for your consent at the time we collect your data. Unless you have given us your valid consent (see below), we will not sell your personal information to or share it with other organisations for marketing purposes, except where we remain the controller of your personal information and share it with third parties who act as a data processor on our behalf and only process the personal information on our instructions and for the purposes set out above. We will provide an option to unsubscribe or opt-out of further communication on any electronic marketing communication sent to you or you may opt-out by contacting us.*',
    legalBasis: 'Legitimate interest (to keep you updated with news in relation to our products and services)',
  },
  {
    purpose: 'Transferring your data to third parties',
    details:
      'If you’ve given us valid consent, we may transfer your personal data to third parties who may further determine the purposes and means of their processing of your personal data (i.e. they will become the controllers in respect to such your personal data) and may contact you by calls, texts and/or emails. You will retain all your rights to your data (see below), including the right to withdraw your consent. You can exercise your rights by contacting us or the third party directly.',
    legalBasis: 'Consent',
  },
  {
    purpose: 'Informing you of changes',
    details: 'We may use your personal data to notify you about changes to our services.',
    legalBasis: 'Legitimate interests (to notify you about changes to our service); Contractual necessity',
  },
  {
    purpose: 'Reorganising our business',
    details:
      'In the event that we are (i) subject to negotiations for the sale of our business or part thereof to a third party, (ii) is sold to a third party or (iii) undergo a re-organisation, we may need to transfer some or all of your personal data to the relevant third party (or its advisors) as part of any due diligence process for the purpose of analysing any proposed sale or re-organisation. We may also need to transfer your personal data to that re-organised entity or third party after the sale or reorganisation for them to use for the same purposes as set out in this Privacy Policy.',
    legalBasis: 'Legitimate interests (in order to allow us to change our business)',
  },
  {
    purpose: 'Ensuring legal or regulatory compliance',
    details:
      'We may process your personal data to comply with our regulatory requirements or dialogue with its regulators as applicable which may include disclosing your personal data to third parties, the court service and/or regulators or law enforcement agencies in connection with enquiries, proceedings, soft credit checks, or other relevant investigations by such parties anywhere in the world or where compelled to do so. Where permitted, we will direct any such request to you or notify you before responding unless doing so would prejudice the prevention or detection of a crime.',
    legalBasis:
      'Legal obligations, Legal claims, Legitimate interests (to cooperate with law enforcement and regulatory authorities)',
  },
]

const PurposeDetailsTable = () => {
  return (
    <Card>
      <CardContent>
        <Table>
          <TableCaption className={'text-left italic'}>
            *Under the Privacy and Electronic Communications (EC Directive) Regulations 2003 (PECR), we send such emails
            based on the existing customer (soft opt-in) exemption.
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className={'w-1/3'}>Purpose</TableHead>
              <TableHead className={'w-1/3'}>Details</TableHead>
              <TableHead className={'w-1/3'}>Legal Basis</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PurposeDetailsData.map((data, index) => (
              <TableRow key={`${index}-${data.purpose}`}>
                <TableCell className="font-medium">{data.purpose}</TableCell>
                <TableCell>{data.details}</TableCell>
                <TableCell>{data.legalBasis}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
const COOKIES_PURPOSE_TABLE_DATA = [
  {
    cookie: 'Universal Analytics (Google)',
    purpose:
      'These cookies collect information about how visitors use our website. We use the information to compile reports and to make improvements. The cookies collect information anonymously, including where visitors have come to the website from and the pages they visited. To opt-out: https://tools.google.com/dlpage/gaoptout',
  },
  {
    cookie: 'Taboola Retargeting',
    purpose:
      'These cookies are used to tailor Taboola adverts to a user’s previous viewing habits. For instance, if you have previously visited our page, you may then see other adverts related to that product or service. Taboola is an ad network that shows sponsored content, usually as links below the article on major news sites.',
  },
  {
    cookie: 'Outbrain Retargeting',
    purpose:
      'These cookies are used to tailor Outbrain adverts to a user’s previous viewing habits. For instance, if you have previously visited our page, you may then see other adverts related to that product or service. Outbrain is an ad network that shows sponsored content, usually as links below the article on major news sites.',
  },
  {
    cookie: 'Adwords Retargeting (Google)',
    purpose:
      'These cookies are used to adjust the targeting of our paid search and display advertising to show ads to users who have previously been to our sites and/or engaged with our page such as completing a form. They contain no personal information.',
  },
  {
    cookie: 'DoubleClick Retargeting',
    purpose:
      'These cookies are used to adjust the targeting of our display advertising to show ads to users who have previously been to our sites and/or engaged with our page such as completing a form. They contain no personal information.',
  },
  {
    cookie: 'Taboola Conversion Tracking',
    purpose: 'These cookies measure ad conversions and optimise spend for advertising campaigns served on Taboola.',
  },
  {
    cookie: 'Outbrain Conversion Tracking',
    purpose: 'These cookies measure ad conversions and optimise spend for advertising campaigns served on Outbrain.',
  },
  {
    cookie: 'Yahoo Conversion Tracking',
    purpose:
      'These cookies measure ad conversions and optimise spend for advertising campaigns served on Yahoo Gemini.',
  },
  {
    cookie: 'Revcontent Conversion Tracking',
    purpose: 'These cookies measure ad conversions and optimise spend for advertising campaigns served on Revcontent.',
  },
  {
    cookie: 'Adwords Conversion Tracking',
    purpose:
      'These cookies measure when a user has completed an action on site such as completing a form. They contain no personal information.',
  },
  {
    cookie: 'Bing Conversion Tracking',
    purpose:
      'These cookies measure when a user has completed an action on site such as completing a form. They contain no personal information.',
  },
  {
    cookie: 'DoubleClick Conversion Tracking',
    purpose:
      'These cookies measure when a user has completed an action on site such as completing a form. They contain no personal information.',
  },
  {
    cookie: 'Facebook Pixel',
    purpose:
      'These cookies measure ad conversions and optimise and build audiences for advertising campaigns served on Facebook. To opt-out: https://www.facebook.com/policies/cookies/.',
  },
  {
    cookie: 'Twitter Pixel',
    purpose:
      'These cookies measure ad conversions and optimise advertising campaigns served on Twitter. To opt-out: https://help.twitter.com/en/safety-and-security/ privacy-controls-for-tailored- ads',
  },
  {
    cookie: 'LinkedIn Pixel',
    purpose:
      'These cookies measure ad conversions and optimise and build audiences for advertising campaigns served on LinkedIn. To opt-out: https://www.linkedin.com/legal/cookie-policy',
  },
  {
    cookie: 'Adsense',
    purpose:
      'AdSense uses cookies to improve advertising e.g. displaying targeted advertisements and avoiding showing advertisements that the user has already seen. These cookies contain no personal data.',
  },
  {
    cookie: 'Usertrack',
    purpose:
      'Usertrack uses cookies and other technologies to collect data on our users’ behaviour (e.g. how much time they spend on which pages, which links they choose to click etc) and their devices (in particular device’s IP address, captured and stored only in anonymised form, preferred language settings etc). This enables us to better understand our users’ needs and to optimise this service and experience. Usertrack stores this information in a pseudonymised user profile. Neither Usertrack nor will we ever use this information to identify individual users or to match it with further data on an individual user.',
  },
]
const CookiePurposeTable = () => {
  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className={'w-1/3'}>Cookie</TableHead>
              <TableHead className={'w-2/3'}>Purpose</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COOKIES_PURPOSE_TABLE_DATA.map((data, index) => (
              <TableRow key={`${index}-${data.purpose}`}>
                <TableCell className="font-medium">{data.cookie}</TableCell>
                <TableCell>{data.purpose}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
const ModalBody = (
  <div className={'space-y-4'}>
    <p>
      Quick Tax Claims Limited (“we”, “us”, “our”) is a company registered in England and Wales with Company Number
      14377745 and its registered office address is at International House, 61 Mosley Street, Manchester, M2 3HZ, United
      Kingdom.
    </p>
    <p>
      This Privacy Policy explains how we collect, use, disclose, and safeguard your personal data when you access or
      use our services (as defined herein) through this website. We will only use the data that we collect about you in
      accordance with the applicable data protection laws including the EU General Data Protection Regulation (GDPR) and
      UK Data Protection Act 2018.
    </p>
    <p>
      For the purposes of GDPR, Quick Tax Claims Limited is the data controller in relation to your data. We are
      registered as a controller with the UK’s supervisory authority: the Information Commissioner’s Office (ICO) under
      registration number ZB635069. You can confirm our registration{' '}
      <LinkText text={'here'} href={'https://ico.org.uk/ESDWebPages/Entry/ZB635069'} />.
    </p>
    <p>
      We reserve the right to modify this Privacy Policy at any time with or without express notice. You agree to review
      this document periodically to be aware of such modifications. Your continued access or use of our services shall
      be deemed as a conclusive acceptance of such modified Privacy Policy.
    </p>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>WHAT DATA WE COLLECT, AND HOW WE COLLECT IT</h3>
      <p>
        When you visit our site, we will do our best to provide you with the information you are looking for. This will
        mean that, sometimes, we may ask you for your name and email address (via a pop-up box on our site) so that we
        are able to send you more information about the services that you have shown an interest in. You are not
        required to submit this information to us and, if you change your mind, you can opt-out at any time by clicking
        the unsubscribe link in the email.
      </p>
      <p>
        Once you proceed to complete our webform in order to receive our services, it will ask you for your contact
        details, such as your name, email address, telephone number, postal address, and/or postal code. We may also
        collect some additional information from and about your computer like your IP address, web browser type and
        version, operating system type and version, browsing history etc. We store your IP addresses in order to stop
        unwanted traffic (i.e. spam) to our site. For example, if we become aware that spam is coming from a particular
        IP address (i.e. computer or location), we can block that IP address.
      </p>
      <p>
        We may also process personal data which we have lawfully obtained from a third party. Where this is the case, we
        will make sure that the data supplier has obtained valid consent with such data sharing from data subjects (i.e.
        you) whose data they share with us, and you will retain all your rights in respect of your data, including the
        right to withdraw your consent (please contact us, if you would like to exercise the rights in respect of your
        personal data). Alternatively, we will make sure that we process your data on the basis of a written agreement
        (such as a data processing agreement) between the relevant data supplier and us. Under such an arrangement, the
        data supplier will be the controller in respect of your data and we will be the processor. The relevant
        agreement will set out the controller’s instructions under which we will process your data.
      </p>
      <p>
        If you are accessing our services through a mobile handheld device, we may request access or permission to
        certain system information including your mobile device ID number, model, manufacturer, etc
      </p>
      <p>
        From time to time, we may change certain details in our web forms and may ask you for additional information. It
        will always be clear from the webform what information we’re requesting, and we only request information that is
        relevant to your request and the service that we’re providing.
      </p>
      <p>
        Additionally, we might collect data about you if you contact us over the telephone, write to us through post, or
        engage with us otherwise through posts or comments on our site.
      </p>
    </div>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>HOW WE USE YOUR DATA</h3>
      <p>
        In order to accurately determine whether you might be entitled to a tax refund, we need to access and assess
        certain personal data. In the following section, we lay out the details of the purpose and legal basis of our
        collection and processing of your personal data
      </p>
      <PurposeDetailsTable />
      <p>
        A legitimate interest is when we have a business or commercial reason to use your information, so long as this
        is not overridden by your own rights and interests.
      </p>
      <p>
        Generally, we do not rely on consent as a legal basis for processing your personal information although we will
        get your consent before sending third party direct marketing communications to you via email or text message.
        You have the right to withdraw consent to marketing at any time by contacting us.
      </p>
      <p>
        We will only use your personal information for the purposes for which we collected it, unless we reasonably
        consider that we need to use it for another reason and that reason is compatible with the original purpose. If
        we need to use your personal information for an unrelated purpose, we will notify you and explain the legal
        basis which allows us to do so. Please note that we may process your personal information without your knowledge
        or consent, in compliance with the rules set out in this section, where this is required or permitted by law.
      </p>
    </div>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>COOKIES</h3>
      <p>
        Cookies are small text files that are placed on your computer by websites that you visit. They are widely used
        in order to make websites work, or work more efficiently, as well as to provide information to the owners of the
        site. At the bottom of this policy, we have included a table, setting out what cookies we use, and the purposes
        for which we use them.
      </p>
      <p>
        Most web browsers allow some control of most cookies through the browser settings. To find out more about
        cookies, including how to see what cookies have been set and how to manage and delete them, visit{' '}
        <LinkText text={'www.aboutcookies.org'} href={'www.aboutcookies.org'} /> or{' '}
        <LinkText text={'www.allaboutcookies.org'} href={'www.allaboutcookies.org'} />.
      </p>
      <p>
        To opt-out of being tracked by Google Analytics across all websites visit{' '}
        <LinkText text={'https://tools.google.com/dlpage/gaoptout'} href={'https://tools.google.com/dlpage/gaoptout'} />
      </p>
    </div>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>COOKIES WE USE, AND THE PURPOSES WE USE THEM FOR</h3>
      <CookiePurposeTable />
    </div>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>TRANSFERRING YOUR DATA</h3>
      <p>
        As of date, we do not transfer your personal data outside of the UK. However, in the event we need to do so, we
        will only do so if such a transfer is safe and your personal information will be secure. This means that when we
        transfer your personal information outside the UK we will only do so where (i) there are binding corporate rules
        in place; or (ii) the country where we are making the transfer to is a country deemed by the UK Information
        Commissioner’s Office to have an adequate level of protection in place for your personal information; or (iii)
        if there is no adequacy decision, where we have a lawful contractual arrangement with the service provider
        containing protections for your personal information (i.e. an international data transfer agreement).
      </p>
    </div>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>STORING YOUR DATA</h3>
      <p>
        We have put in place appropriate security measures to prevent personal information from being accidentally lost,
        used or accessed unlawfully, altered or disclosed. We limit access to your personal information to those who
        have a genuine business need to access it. Those processing your information will do so only in an authorised
        manner and are subject to a duty of confidentiality.
      </p>
      <p>
        Our retention periods for personal data are based on business needs and legal requirements. We will keep your
        personal data for as long as is necessary for the processing purpose(s) for which they were collected and any
        other permitted linked purpose. We may further retain your data in an anonymous or aggregated form where that
        data would not identify you personally. We will cease to retain your personal data or remove the means by which
        such data can be associated with you, as soon as it is reasonable to assume that such retention no longer serves
        the purpose for which it was collected, and is no longer necessary for legal or business purposes. When we no
        longer have a purpose for retaining your personal data, we will destroy it and take commercially reasonable
        measures to make sure that the data is irrecoverable and irreproducible.
      </p>
    </div>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>YOUR RIGHTS</h3>
      <p>
        Your rights will be determined by the country in which you reside. If you reside in the European Economic Area
        or the United Kingdom, you have certain rights under GDPR in relation to your personal data. In relation to our
        site, and the service that we provide, those rights are set out in the table above. We further explain these
        rights, and your other rights, below.
      </p>
      <p>
        Right of access – You have the right at any time to ask us for a copy of the personal information that we hold
        about you, and to check that we are lawfully processing it.
      </p>
      <p>
        Right of rectification – If personal information that we hold about you is not accurate or is out of date and
        requires amendment or correction you have a right to have the data rectified or completed.
      </p>
      <p>
        Right of erasure – In certain circumstances, you have the right to request that personal information we hold
        about you is erased (e.g. if the information is no longer necessary for the purposes for which it was collected
        or processed).
      </p>
      <p>
        Right to object to or restrict processing – In certain circumstances, you have the right to object to our
        processing of your personal information. For example, if we are processing your information based on our
        legitimate interests, and there are no compelling legitimate grounds for our processing which override your
        rights and interests.
      </p>
      <p>
        Right of data portability – In certain instances, you have a right to receive any personal information that we
        hold about you in a structured, commonly used and machine-readable format.
      </p>
      <p>
        Right to withdraw consent – In the limited circumstances where you may have provided your consent to the
        collection, processing and transfer of your personal information for a specific purpose, you have the right to
        withdraw your consent for that specific processing at any time.
      </p>
      <p>
        Right not to be subject to automated individual decision making – You have the right not be subject to a
        decision based solely on automated processing (or profiling) that produces legal effects concerning you or
        similarly significantly affects you.
      </p>
      <p>
        Right to make a complaint – You may make a complaint about our processing of your personal information by
        contacting us via the contact details set out in this privacy policy. While we hope that we would be able to
        address any issues you have in respect of this processing, you may also make a complaint to the UK’s data
        protection regulator (see below).
      </p>
      <p>
        As explained above, you can opt-out of sharing your data and submit a request for the exercise of your statutory
        rights by emailing us at: info@quicktaxclaims.co.uk
      </p>
      <p>
        We hope that we can resolve any query or concern you may raise about our use of your personal information. If
        you are unhappy with how we have processed your data, you have the right to make a complaint to the Information
        Commissioner’s Office (ICO) <LinkText text={'here'} href={'https://ico.org.uk/make-a-complaint/'} />.
      </p>
    </div>
    <div className="space-y-4">
      <h3 className={'font-bold text-gray-900 dark:text-white'}>CONTACTING US</h3>
      <p>
        Quick Tax Claims Limited has a “Data Protection Officer” (DPO) who is responsible for all matters relating to
        privacy and data protection and they can be reached at – Attn: Quick Tax Claims Limited Data Protection Officer.
        Address: International House, 61 Mosley Street, Manchester, M2 3HZ, United Kingdom. Email:{' '}
        <LinkText text="info@quicktaxclaims.co.uk" href={'mailto:info@quicktaxclaims.co.uk'} />
      </p>
    </div>
    <p>
      If you have any questions regarding this Privacy Policy, or any questions relating to data protection or privacy,
      you can contact us at: <LinkText text="info@quicktaxclaims.co.uk" href={'mailto:info@quicktaxclaims.co.uk'} />
    </p>
  </div>
)

const PrivacyModal = () => {
  const { fileURL, setFileURL } = useSystemValues()
  const router = useRouter()
  return (
    <BaseModal
      size={'lg'}
      title={'ABOUT US'}
      body={ModalBody}
      show={fileURL === PDFTYPE.PRIVACY_POLICY}
      onClose={() => {
        setFileURL(null)
        delete router.query['open-pdf']
        void router.push({ pathname: router.pathname, query: router.query })
      }}
    />
  )
}

export default PrivacyModal
