import type { Meta, StoryObj } from '@storybook/react'
import DatePicker from './DateField'
import { withMaxWidthDecorator } from '../../../../.storybook/decorators'

const meta: Meta<typeof DatePicker> = {
  title: 'Form/DateField',
  component: DatePicker,
  tags: ['autodocs'],
  args: {
    firstEvents: {
      day: true,
      month: true,
      year: true,
    },
    value: {
      day: '',
      month: '',
      year: '',
    },
    handleFieldError: () => {},
    onChange: () => {},
    maxYear: 2005,
    minYear: 1923,
  },
  argTypes: {
    firstEvents: {
      control: {
        type: 'select',
      },
    },
    readOnly: {
      table: {
        disable: true,
      },
    },
    value: {
      table: {
        disable: true,
      },
    },
  },
  decorators: [withMaxWidthDecorator],
}

type Story = StoryObj<typeof DatePicker>

export const Default: Story = {
  render: args => <DatePicker {...args} />,
}

export const Invalid: Story = {
  render: args => <DatePicker {...args} />,
  args: {
    firstEvents: {
      day: false,
      month: false,
      year: false,
    },
    value: {
      day: '',
      month: '',
      year: '',
    },
    readOnly: true,
  },
  argTypes: {
    readOnly: {
      table: {
        disable: true,
      },
    },
    value: {
      table: {
        disable: true,
      },
    },
  },
}
export const Valid: Story = {
  render: args => <DatePicker {...args} />,
  args: {
    firstEvents: {
      day: false,
      month: false,
      year: false,
    },
    value: {
      day: '20',
      month: '02',
      year: '1995',
    },
    readOnly: true,
  },
  argTypes: {
    readOnly: {
      table: {
        disable: true,
      },
    },
    value: {
      table: {
        disable: true,
      },
    },
  },
}

export default meta
