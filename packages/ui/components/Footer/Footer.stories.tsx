import type { Meta, StoryObj } from "@storybook/react";
import Footer from "./Footer";
import { useArgs, useEffect } from "@storybook/preview-api";

const meta: Meta<typeof Footer> = {
  title: "Layout/Footer",
  component: Footer,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: false
    },
  },
};

type Story = StoryObj<typeof Footer>;
export const Default: Story = {
  render: (args, { globals: { theme } }) => {
    const [_, updateArgs] = useArgs();

    useEffect(() => {
      updateArgs({ theme: theme === "light" ? 0 : 1 });
    }, [theme]);
    return <Footer {...args} />;
  },
};

export default meta;
