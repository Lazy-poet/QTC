import type { Meta, StoryObj } from "@storybook/react";
import Features from "./Features";
import { ValueProvider } from "../../../../apps/qtc-new/contexts/ValueContext";
import { _data } from "../../../../apps/qtc-new/components/HeroSection";

const meta: Meta<typeof Features> = {
  title: "Components/Features Card",
  component: Features,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof Features>;

export const Default: Story = {
  args: {
    features: _data,
  },
  render: (args) => (
    <ValueProvider>
      <Features {...args} />
    </ValueProvider>
  ),
};

export default meta;
