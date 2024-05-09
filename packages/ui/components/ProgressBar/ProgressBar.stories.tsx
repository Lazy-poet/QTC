import type { Meta, StoryObj } from "@storybook/react";
import { useArgs } from "@storybook/preview-api";
import ProgressBar from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = {
  title: "Components/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  args: {
    value: 50,
    goToPrevStep: () => {},
    hide: false,
  },
  argTypes: {
    value: {
      control: {
        type: "number",
        max: 100,
        min: 0,
      },
    },
  },
};

type Story = StoryObj<typeof ProgressBar>;
export const Default: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();
    const goToPrevStep = () => {
      updateArgs({ value: Math.max(0, _.value - 10) });
    };
    return <ProgressBar {...args} goToPrevStep={goToPrevStep} />;
  },
};

export default meta;
