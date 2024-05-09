import type { Meta, StoryObj } from "@storybook/react";
import Radio from "./Radio";
import { useArgs } from "@storybook/preview-api";
import {withMaxWidthDecorator} from "../../../../.storybook/decorators";

const meta: Meta<typeof Radio> = {
  title: "Form/Radio/Radio",
  component: Radio,
  tags: ["autodocs"],
  args: {
    onChange: () => {},
  },
  argTypes: {
    label: {
      control: "text",
    },
    error: {
      control: false,
    },
  },
  decorators: [withMaxWidthDecorator],

};

type Story = StoryObj<typeof Radio>;

export const Default: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();
    const handleChange = () => {
      updateArgs({ checked: true });
    };
    return <Radio {...args} onChange={handleChange} />;
  },
  args: {
    label: "Default State",
  },
};
export const Error: Story = {
  render: (args) => {
    return <Radio {...args} error checked={false} />;
  },
  args: {
    label: "Error State",
  },
  argTypes: {
    checked: {
      control: false,
    },
  },
};

export default meta;
