import type {Meta, StoryObj} from "@storybook/react";
import ClaimTable from "./ClaimTable";
import DropdownMenu from "../Dropdown/Dropdown";

const meta: Meta<typeof ClaimTable> = {
  title: "Components/Tables/Claim Table",
  component: ClaimTable,
  tags: ["autodocs"],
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
    onDelete: id => {}
  }
};

type Story = StoryObj<typeof ClaimTable>;

const args = {
  columns: ["Lender", "Year", "Payout", "Tax"],
  rows: [
    {
      Lender: "Lender 1",
      Payout: "45.00",
      Year: 2019,
      Tax: "4.28",
      id: "Lender 1-2019",
    },
    {
      Lender: "Lender 1",
      Payout: "90.00",
      Year: 2020,
      Tax: "8.56",
      id: "Lender 1-2020",
    },
    {
      Lender: "Lender 2",
      Payout: "213.00",
      Year: 2019,
      Tax: "20.28",
      id: "Lender 2-2019",
    },
  ],
};
const mobileArgs = {
  columns:['Lender', 'Tax deduction'],
  rows: args.rows.map(({Lender, Year, Tax, id}) => ({
    Lender,
    'Tax deduction': `${Year}, ￡${Tax}`,
    id,
  })),
};
export const Default: Story = {
  render: (args) => (
    <>
      <div className={'hidden w-full table:table'}><ClaimTable {...args} /></div>
      <div className="table:hidden"><ClaimTable {...args} {...mobileArgs} /></div>
    </>
  ),
  args,
};

export default meta;
