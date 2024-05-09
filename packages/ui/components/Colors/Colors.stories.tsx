import type { Meta, StoryObj } from "@storybook/react";

import Colors from "./Colors";
const meta: Meta<typeof Colors> = {
  title: "Styles/Color",
  component: Colors,
  tags: ["autodocs"],
  args: {
    color: "text-gray-500",
    backgroundColor:"bg-sky-200"
  },
};

type Story = StoryObj<typeof Colors>;

export const Default: Story = {
  render: (args) => <Colors {...args} />,
};

export default meta;
