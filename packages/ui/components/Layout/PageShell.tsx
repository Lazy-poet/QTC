import { STEP, font } from '@qtc-repo/common/constants'
import ProgressBarShell from '../ProgressBar/ProgressBar.shell'
import ClaimStep from 'qtc-new/app/components/Claim/ClaimStep'
import ClaimWrapper from 'qtc-new/app/components/Claim/ClaimWrapper'
import Main from './Main'

const PageShell = () => {
  return (
    <div
      className={`${font.variable} flex max-h-[calc(100vh-32px)] flex-col justify-start overflow-hidden font-sans   shadow-sm `}
    >
      <Main>
        <div>
          <ClaimWrapper>
            <div className="relative w-full">
              <ProgressBarShell />

              <div className="relative flex h-[calc(100vh-140px)] w-full overflow-hidden">
                <ClaimStep step={STEP.STORYBOOK_SHELL} shell>
                  <div
                    className={
                      'block h-[200px] w-full gap-5 rounded-lg bg-gray-200 dark:bg-gray-700 sm:h-[400px] sm:grid-cols-2'
                    }
                  />
                </ClaimStep>
              </div>
            </div>
          </ClaimWrapper>
        </div>
      </Main>
      <div className={'absolute -bottom-4 left-0 z-50 h-8 w-full bg-white shadow-md dark:bg-gray-900'} />
    </div>
  )
}

export default PageShell
