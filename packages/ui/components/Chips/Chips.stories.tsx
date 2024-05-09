import type { Meta, StoryObj } from "@storybook/react";
import Lenders from "../../../../apps/qtc-new/components/steps/Lenders";

const meta: Meta<typeof Lenders> = {
  title: "Components/Chips",
  component: Lenders,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof Lenders>;

export const Default: Story = {
  render: (args) => <Lenders />,
};

export default meta;
