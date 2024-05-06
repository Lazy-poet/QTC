import type { Meta, StoryObj } from "@storybook/react";
import { withMaxWidthDecorator } from "../../../../.storybook/decorators";
import MuiSelect from "./MuiSelect";
import { useArgs } from "@storybook/preview-api";

const options = ["Option 1", "Option 2", "Option 3"].map((opt) => ({
  label: opt,
  value: opt,
}));
const meta: Meta<typeof MuiSelect> = {
  title: "Form/Select/Mui Select",
  component: MuiSelect,
  decorators: [withMaxWidthDecorator],
  tags: ["autodocs"],
  args: {
    options,
    label: "Select an option",
  },
  argTypes: {},
};

type Story = StoryObj<typeof MuiSelect>;

export const Default: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();

    const onChange = () => {
      updateArgs({ success: true });
    };
    return <MuiSelect {...args} onChange={onChange} />;
  },
};

export const DisabledOptions: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();

    const onChange = () => {
      updateArgs({ success: true });
    };

    const disabledOptions = options.map((option) => ({
      ...option,
      disabled: true,
    }));

    return (
      <MuiSelect {...args} onChange={onChange} options={disabledOptions} />
    );
  },
};
export default meta;
