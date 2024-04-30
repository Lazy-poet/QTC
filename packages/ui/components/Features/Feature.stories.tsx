import type { Meta, StoryObj } from "@storybook/react";
import Features from "../../../../apps/qtc-new/components/Features";
import { ValueProvider } from "../../../../apps/qtc-new/contexts/ValueContext";

const meta: Meta<typeof Features> = {
  title: "Features Card",
  component: Features,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof Features>;

export const Default: Story = {
  render: (args) => (
    <ValueProvider>
      <Features />
    </ValueProvider>
  ),
};

export default meta;
