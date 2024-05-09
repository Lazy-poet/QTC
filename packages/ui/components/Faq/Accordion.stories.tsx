import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "./Faq";
import { useArgs } from "@storybook/preview-api";
const meta: Meta<typeof Accordion> = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: {
    open: true,
    title: "Accordion title",
    body: "Lorem ipsum dolor sit amet, consectetur adip incididunt ut labore et",
  },
  argTypes: {
    index: {
      table: {
        disable: true,
      },
    },
  },
};

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();
    const onClick = () => {
      updateArgs({ open: !args.open });
    };
    return <Accordion {...args} onClick={onClick} />;
  },
};

export default meta;
