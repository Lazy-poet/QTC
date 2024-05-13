import type { Meta, StoryObj } from "@storybook/react";
import UserDetailsTable from "./UserDetailsTable";
import DropdownMenu from "../Dropdown/Dropdown";

const meta: Meta<typeof UserDetailsTable> = {
  title: "Components/Tables/Details Table",
  component: UserDetailsTable,
  tags: ["autodocs"],
  argTypes: {
    rows: {
      control: false,
    },
  },
};

type Story = StoryObj<typeof UserDetailsTable>;

const args = {
  rows: [
    { key: "Full Name", value: "John G. Doe", step: 0 },
    { key: "Address", value: "22 Richmond Court, CH54 2WE", step: 0 },
    { key: "Phone", value: "07134566722", step: 0 },
    { key: "Date of birth", value: "12/06/2000", step: 0 },
  ],
  onEdit: () => {},
};
export const Default: Story = {
  render: (args) => (
    <>
      <UserDetailsTable {...args} />
      <DropdownMenu onEdit={() => {}} onDelete={() => {}} />
    </>
  ),
  args,
};

export default meta;
