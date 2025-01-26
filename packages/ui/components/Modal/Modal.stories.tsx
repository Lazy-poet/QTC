import type { Meta, StoryObj } from '@storybook/react'
import { Modal } from './Modal'
import { useArgs } from '@storybook/preview-api'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    body: {
      control: 'text',
    },
  },
}

export const Base: StoryObj<typeof Modal> = {
  render: args => {
    const [, updateArgs] = useArgs()
    return (
      <>
        <button
          className="w-fit rounded bg-gray-600 p-2 text-white"
          onClick={() => {
            updateArgs({ open: true })
          }}
        >
          Show Modal
        </button>
        <Modal {...args} onOpenChange={() => updateArgs({ open: false })} />
      </>
    )
  },
  args: {
    title: 'Base Modal',
    body: (
      <>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates architecto, eveniet rem a deserunt quae
        dignissimos tempore enim culpa dolor harum, aut cumque quam quasi accusantium maxime error ipsa quos?
        <br />
        <br />
        Voluptas saepe, porro maxime sunt blanditiis perspiciatis minus dolores distinctio voluptatum optio illum
        architecto aliquam libero soluta! Dolor provident sequi consequuntur molestiae molestias quis labore eius.
        <br />
        <br />
        Nesciunt illum deserunt facilis? Ut nihil ipsam doloribus dicta voluptatem porro sint expedita. Perspiciatis
        molestiae neque aliquid magni culpa fugiat ea perferendis consequatur beatae, alias quasi facere obcaecati
        excepturi rerum repellendus ullam dolorum expedita! Eos eaque sapiente quidem quasi culpa cumque est deleniti
        officiis suscipit, dolorum illo, nostrum eum neque iure voluptate? Dicta sequi quia sint asperiores, libero
        numquam consequatur itaque facilis cupiditate quasi.
      </>
    ),
    onOpenChange: () => {},
  },
}

export default meta
