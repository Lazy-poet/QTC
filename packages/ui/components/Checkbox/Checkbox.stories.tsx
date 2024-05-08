import type { Meta, StoryObj } from "@storybook/react";
import Checkbox from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Form/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    onChange: () => {},
  },
  argTypes: {
    label: {
      control: "text",
    },
    error: {
      control: false,
    },
  },
};

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: (args) => {
    return <Checkbox {...args} />;
  },
  args: {
    label: "Default State",
  },
};
export const Error: Story = {
  render: (args) => {
    return <Checkbox {...args} error checked={false} />;
  },
  args: {
    label: "Error State",
  },
  argTypes: {
    checked: {
      control: false,
    },
  },
};
export const Checked: Story = {
  render: (args) => {
    return <Checkbox {...args} checked />;
  },
  args: {
    label: "Checked State",
  },
};

export default meta;
