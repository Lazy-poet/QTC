import type { Meta, StoryObj } from "@storybook/react";

import Colors from "./Colors";
const sampleText =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi non quis exercitationem culpa nesciunt nihil aut nostrum explicabo reprehenderit optio amet ab temporibus asperiores quasi cupiditate. Voluptatum ducimus voluptates voluptas";
const meta: Meta<typeof Colors> = {
  title: "Components/Color",
  component: Colors,
  tags: ["autodocs"],
  args: {
    color: "text-gray-500",
    backgroundColor: "bg-sky-200",
  },
};

type Story = StoryObj<typeof Colors>;

export const Default: Story = {
  render: (args) => <Colors {...args} />,
};

export default meta;
