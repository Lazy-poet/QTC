import type { Meta, StoryObj } from '@storybook/react'
import LinkText from './LinkText'

const meta: Meta<typeof LinkText> = {
  title: 'Styles/Typography/LinkText',
  component: LinkText,
  tags: ['autodocs'],
  args: {
    text: 'inline clickable link text',
    onClick: () => {},
  },
}
export const Default: StoryObj<typeof LinkText> = {
  render: args => (
    <>
      This is an <LinkText {...args} />, right?{' '}
    </>
  ),
}
export default meta
