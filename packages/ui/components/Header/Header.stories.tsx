import type { Meta, StoryObj } from "@storybook/react";
import Header from "./Header";
import { useArgs, useEffect } from "@storybook/preview-api";
const meta: Meta<typeof Header> = {
  title: "Layout/Header",
  component: Header,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: false,
    },
  },
};

type Story = StoryObj<typeof Header>;
export const Default: Story = {
  render: (args, { globals: { theme } }) => {
    const [_, updateArgs] = useArgs();

    useEffect(() => {
      updateArgs({ theme: theme === "light" ? 0 : 1 });
    }, [theme]);
    return <Header {...args} />;
  },
};

export default meta;
