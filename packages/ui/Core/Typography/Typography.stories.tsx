import type { Meta, StoryObj } from "@storybook/react";

import Typography from "./Typography";
const sampleText =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi non quis exercitationem culpa nesciunt nihil aut nostrum explicabo reprehenderit optio amet ab temporibus asperiores quasi cupiditate. Voluptatum ducimus voluptates voluptas";
const meta: Meta<typeof Typography> = {
  title: "Components/Typography",
  component: Typography,
  tags: ["autodocs"],
  args: {
    text: sampleText,
    font: "text-3xl	",
    fontWeight: "font-bold",
    color: "text-gray-500",
  },
};

type Story = StoryObj<typeof Typography>;

export const Default: Story = {
  render: (args) => <Typography {...args} />,
};

export default meta;
