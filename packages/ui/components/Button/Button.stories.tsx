import type { Meta, StoryObj } from "@storybook/react";
import Button from "./NextButton";
import { withMaxWidthDecorator } from "../../../../.storybook/decorators";

const meta: Meta<typeof Button> = {
  title: "Form/Next Button",
  component: Button,
  decorators: [withMaxWidthDecorator],
  tags: ["autodocs"],
  args: {
    label: "Next",
    loading: false,
    helper: "Need Help?",
    timer: "60 seconds remaining",
    onClick: () => {},
    buttonRef: undefined,
    secure: true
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
