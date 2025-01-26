'use client'
import Link from 'next/link'
import { THEME } from '@qtc-repo/common/contexts/ThemeContext'
import Logo from 'qtc-new/app/components/Logo'
import TermsModal from 'qtc-new/app/components/Modals/TermsModal'
import PrivacyModal from 'qtc-new/app/components/Modals/PrivacyModal'

const Footer = ({ theme }: { theme: THEME }) => {
  return (
    <footer className="relative z-20 bg-gray-50 px-4 py-16 dark:bg-gray-800">
      <div className="mx-auto max-w-screen-xl text-center">
        <div className="mx-auto w-max">
          <Logo dark={theme === THEME.LIGHT} />
        </div>
        <div className="mt-6 flex flex-col items-center justify-start gap-8 text-center">
          <p className="mx-auto max-w-2xl text-gray-500 dark:text-gray-400">
            Quick Tax Claims Limited | Company Number: 14377745 | Address: International House, 61 Mosley Street,
            Manchester, M2 3HZ | info@quicktaxclaims.co.uk{' '}
          </p>
          <div className="mx-auto max-w-2xl text-gray-500 dark:text-gray-400">
            Quick Tax Claims Limited provides services in line with its <TermsModal /> and <PrivacyModal />
          </div>
          <span className="w-full text-sm text-gray-500 dark:text-gray-400 sm:text-center">
            © 2023&nbsp;
            <Link href="/" className="hover:underline">
              Quick Tax Claims Limited
            </Link>
            . All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
