'use client'
import Logo from '@/components/Logo'
import { SignIn } from '@clerk/nextjs'
import { PDFTYPE, STEP } from '@qtc-repo/common/constants'
import { useSystemValues } from '@qtc-repo/common/contexts/SharedContext'
import { THEME, useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import FontWrapper from '@qtc-repo/ui/components/FontWrapper'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import { Card } from '@qtc-repo/ui/components/shadcn/card'

const Signin = () => {
  const { theme } = useThemeContext()
  const { openPdf, userData } = useSystemValues()
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
      <FontWrapper />
      <section className="">
        <div className="mx-auto max-w-screen-xl px-4 py-8 lg:grid lg:grid-cols-12 lg:gap-20 lg:py-16">
          <div className="col-span-6 mr-auto hidden flex-col justify-between lg:flex xl:mb-0">
            <div>
              <div className="mb-6 inline-flex items-center text-2xl font-semibold text-gray-900 dark:text-white lg:mb-10">
                <Logo dark={theme === THEME.LIGHT} />
              </div>
              <div className="flex">
                <svg
                  className="text-primary-600 mr-2 h-5 w-5 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <div>
                  <h3 className="mb-2 text-xl font-bold leading-none text-gray-900 dark:text-white">
                    Get started quickly
                  </h3>
                  <p className="mb-2 font-light text-gray-500 dark:text-gray-400">
                    Integrate with developer-friendly APIs or choose low-code.
                  </p>
                </div>
              </div>
              <div className="flex pt-8">
                <svg
                  className="text-primary-600 mr-2 h-5 w-5 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <div>
                  <h3 className="mb-2 text-xl font-bold leading-none text-gray-900 dark:text-white">
                    Support any business model
                  </h3>
                  <p className="mb-2 font-light text-gray-500 dark:text-gray-400">
                    Host code that you don&apos;t want to share with the world in private.
                  </p>
                </div>
              </div>
              <div className="flex pt-8">
                <svg
                  className="text-primary-600 mr-2 h-5 w-5 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <div>
                  <h3 className="mb-2 text-xl font-bold leading-none text-gray-900 dark:text-white">
                    Join millions of businesses
                  </h3>
                  <p className="mb-2 font-light text-gray-500 dark:text-gray-400">
                    Flowbite is trusted by ambitious startups and enterprises of every size.
                  </p>
                </div>
              </div>
            </div>
            <nav className="mt-10">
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
              <ul className="flex space-x-4"></ul>
            </nav>
          </div>
          <div className="mb-2 text-center lg:hidden">
            <div className="inline-flex items-center text-2xl font-semibold text-gray-900 dark:text-white lg:hidden">
              <Logo dark={theme === THEME.LIGHT} />
            </div>
          </div>
          <div className="col-span-6 mx-auto h-full w-full rounded-lg sm:max-w-lg md:mt-0 xl:p-0">
            <SignIn
              routing="hash"
              fallbackRedirectUrl={`/claim?emp_stat=${userData.employment_status}&earnings=${userData.earnings}`}
              transferable={false}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export { getServerSideProps } from '.'

export default Signin
