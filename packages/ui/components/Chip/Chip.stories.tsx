import type { Meta, StoryObj } from "@storybook/react";
import Chip from "./Chip";

const meta: Meta<typeof Chip> = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  args: {
    onClear: () => {},
  },
  argTypes: {
    color: {
      control: false,
    },
    label: {
      control: false,
    },
  },
};

type Story = StoryObj<typeof Chip>;

export const Chips: Story = {
  render: (args) => {
    return (
      <div className="flex gap-5 flex-wrap">
        <Chip {...args} color="blue" label="Default Chip" />
        <Chip {...args} color="red" label="Red Chip" />
        <Chip {...args} color="green" label="Green Chip" />
        <Chip {...args} color="yellow" label="Yellow Chip" />
      </div>
    );
  },
};

export default meta;
