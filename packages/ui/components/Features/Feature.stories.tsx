import type { Meta, StoryObj } from "@storybook/react";
import Features from "./Features";
import { _data } from "../../../../apps/qtc-new/components/HeroSection";

const meta: Meta<typeof Features> = {
  title: "Sections/Feature Cards",
  component: Features,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof Features>;

export const Default: Story = {
  args: {
    features: _data,
  },
  render: (args) => (
      <Features {...args} />
  ),
};

export default meta;
