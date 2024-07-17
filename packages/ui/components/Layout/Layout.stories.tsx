import type { Meta, StoryObj } from '@storybook/react'
import Main from './Main'
import ClaimWrapper from 'qtc-new/components/Claim/ClaimWrapper'
import ClaimStep from 'qtc-new/components/Claim/ClaimStep'
import { useSystemValues } from '@qtc-repo/common/contexts/SharedContext'
import { useEffect } from '@storybook/preview-api'
import { font, STEP } from '@qtc-repo/common/constants'
import ProgressBarShell from '../ProgressBar/ProgressBar.shell'

const meta: Meta<typeof Main> = {
  title: 'Layout/Page Shell',
  component: Main,
}

export const PageShell: StoryObj<typeof Main> = {
  render: () => {
    const { setStep } = useSystemValues()
    useEffect(() => {
      setStep(STEP.STORYBOOK_SHELL)
    }, [])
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
                  <ClaimStep step={STEP.STORYBOOK_SHELL}>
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
  },
}
export default meta
