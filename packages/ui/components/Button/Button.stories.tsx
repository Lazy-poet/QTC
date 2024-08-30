import type { Meta, StoryObj } from '@storybook/react'
import Button from './Button'

const meta: Meta<typeof Button> = {
  title: 'Form/Button/Default Button',
  component: Button,
  args: {
    children: 'Default Btn',
  },
  argTypes: {
    children: {
      control: 'text',
    },
  },
}

type Story = StoryObj<typeof Button>

export const Default: Story = {
  render: args => <Button>{args.children || 'Default Btn'}</Button>,
}

export default meta
