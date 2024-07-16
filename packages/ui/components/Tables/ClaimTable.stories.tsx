import type { Meta, StoryObj } from '@storybook/react'
import ClaimTable from './ClaimTable'

const meta: Meta<typeof ClaimTable> = {
  title: 'Components/Tables/Claim Table',
  component: ClaimTable,
  tags: ['autodocs'],
  argTypes: {
    rows: {
      control: false,
    },
    columns: {
      control: false,
    },
  },
  args: {
    onEdit: () => {},
    onDelete: _ => {},
  },
}

type Story = StoryObj<typeof ClaimTable>

const args = {
  columns: ['Lender', 'Year', 'Payout', 'Tax'],
  rows: [
    {
      Lender: 'Bank Lender 1',
      Payout: '45.00',
      Year: 'Before 2019',
      Tax: '4.28',
      id: 'Lender 1-Before 2019',
    },
    {
      Lender: 'Lender 2',
      Payout: '90.00',
      Year: 2019,
      Tax: '8.56',
      id: 'Lender 1-2019',
    },
    {
      Lender: 'Lender 2',
      Payout: '213.00',
      Year: 2020,
      Tax: '20.28',
      id: 'Lender 2-2020',
    },
  ],
}
const mobileArgs = {
  columns: ['Lender', 'Year', 'Tax'],
  rows: args.rows.map(({ Lender, Year, Tax, id }) => ({
    Lender,
    Tax: `￡${Tax}`,
    Year,
    id,
  })),
}
export const Default: Story = {
  render: args => (
    <>
      <div className={'hidden w-full table:table'}>
        <ClaimTable {...args} />
      </div>
      <div className="table:hidden">
        <ClaimTable {...args} {...mobileArgs} />
      </div>
    </>
  ),
  args,
}

export default meta
