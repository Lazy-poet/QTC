import type { Meta, StoryObj } from "@storybook/react";
import Button from "./NextButton";

const meta: Meta<typeof Button> = {
  title: "Next Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    label: "Next",
    loading: false,
    helper: "Need Help?",
    timer: "60 seconds remaining",
    onClick: () => {},
    buttonRef: undefined,
  },
  argTypes: {
    buttonRef: {
      control: "select",
    },
  },
};

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: (args) => <Button {...args} />,
};

export default meta;
