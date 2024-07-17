import { useSystemValues } from '@qtc-repo/common/contexts/SharedContext'
import LinkText from '../../LinkText/LinkText'
import { PDFTYPE } from '@qtc-repo/common/constants'

const Footer = () => {
  const { openPdf } = useSystemValues()
  return (
    <footer className=" relative z-20 w-full border-t border-gray-200 bg-gray-50 py-4 shadow dark:border-gray-600  dark:bg-gray-800 md:py-6 lg:max-w-[calc(100%-28rem)]">
      <div className="mx-auto max-w-full flex-wrap px-4 sm:flex sm:items-center sm:justify-between sm:gap-3 sm:px-8 lg:w-[45rem] xl:px-0">
        <span className="text-sm text-gray-500 dark:text-gray-400 sm:text-center">
          © 2023 Quick Tax Claims Limited. All Rights Reserved.
        </span>
        <ul className="mt-3 flex flex-wrap items-center text-sm font-medium text-gray-500 dark:text-gray-400 sm:mt-0">
          <li className={'me-4 md:me-6'}>
            <LinkText hover text={'Terms of Engagement'} onClick={() => openPdf(PDFTYPE.TERMS_OF_ENGAGEMENT)} />
          </li>
          <li className={'me-4'}>
            <LinkText hover text={'Privacy Policy'} onClick={() => openPdf(PDFTYPE.PRIVACY_POLICY)} />
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
