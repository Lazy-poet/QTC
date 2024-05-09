import type { Meta, StoryObj } from "@storybook/react";

import { DOB } from "../../../../apps/qtc-new/components/BasicInfo";
import { ValueProvider } from "../../../../apps/qtc-new/contexts/ValueContext";

const meta: Meta<typeof DOB> = {
  title: "Components/Dropdown",
  component: DOB,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof DOB>;

export const Default: Story = {
  render: (args) => <DOB />,
};

export default meta;
