import type { Meta, StoryObj } from '@storybook/react'
import Callout from './Callout'
import { withMaxWidthDecorator } from '../../../../.storybook/decorators'

const meta: Meta<typeof Callout> = {
  title: 'Components/Callout Card',
  component: Callout,
  tags: ['autodocs'],
  decorators: [withMaxWidthDecorator],
  args: {
    content: (
      <>
        <p className="py-1 text-base ">Your refund could be</p>
        <h2 className="py-2.5 text-[40px] font-semibold leading-10 ">
          <span className="-mt-2 text-2xl">£</span>
          {85.0}
        </h2>
      </>
    ),
  },
  argTypes: {
    content: {
      control: false,
    },
  },
}

export const Default: StoryObj<typeof Callout> = {
  render: args => <Callout {...args} />,
}
export default meta
