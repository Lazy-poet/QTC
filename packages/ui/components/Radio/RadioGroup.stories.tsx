import type { Meta, StoryObj } from '@storybook/react'
import RadioGroup from './RadioGroup'
import { useState } from '@storybook/preview-api'
import InputHelper from '../Form/InputHelper'
import { withMaxWidthDecorator } from '../../../../.storybook/decorators'

const meta: Meta<typeof RadioGroup> = {
  title: 'Form/Radio/Radio Group',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {},
  argTypes: {
    label: {
      control: 'text',
    },
    error: {
      control: false,
    },
    helper: {
      control: false,
    },
  },
  decorators: [withMaxWidthDecorator],
}

type Story = StoryObj<typeof RadioGroup>

export const Default: Story = {
  render: args => {
    const [selected, setSelected] = useState<number | null>(null)
    return (
      <RadioGroup
        {...args}
        options={[
          { label: 'Checkbox 1', value: 'Checkbox 1' },
          { label: 'Checkbox 2', value: 'Checkbox 2' },
          { label: 'Checkbox 3', value: 'Checkbox 3' },
        ]}
      />
    )
  },
  args: {
    label: 'Default Radio Group',
  },
}
export const Error: Story = {
  render: args => {
    return (
      <RadioGroup
        {...args}
        error
        options={[
          { label: 'Checkbox 1', value: 'Checkbox 1' },
          { label: 'Checkbox 2', value: 'Checkbox 2' },
          { label: 'Checkbox 3', value: 'Checkbox 3' },
        ]}
      />
    )
  },
  args: {
    label: 'Default Radio Group',
    helper: <InputHelper error text="Please select an option" />,
  },
}

export default meta
