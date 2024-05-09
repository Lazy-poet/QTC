import type { Meta, StoryObj } from "@storybook/react";

import PageShell from "./PageShell";
import Loading from "../../../../apps/qtc-new/components/Loading";

const meta: Meta<typeof PageShell> = {
  title: "Components/Page Shell",
  component: PageShell,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof PageShell>;

export const Default: Story = {
  args: {
    children: <div className="w-full h-screen bg-gray-400 "></div>,
  },
  render: (args) => <PageShell {...args} />,
};
``;

export default meta;
