import type { Meta, StoryObj } from '@storybook/react'
import Main from './Main'
import PageShellComp from './PageShell'
const meta: Meta<typeof Main> = {
  title: 'Layout/Page Shell',
  component: Main,
}

export const PageShell: StoryObj<typeof Main> = {
  render: () => {
    return <PageShellComp />
  },
}
export default meta
