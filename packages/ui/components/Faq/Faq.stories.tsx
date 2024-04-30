import type { Meta, StoryObj } from "@storybook/react";
import Faq, { Accordion } from "../../../../apps/qtc-new/components/Faq";

const meta: Meta<typeof Faq> = {
  title: "FAQ",
  component: Faq,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof Faq>;

export const Default: Story = {
  render: (args) => <Faq />,
};

export default meta;
