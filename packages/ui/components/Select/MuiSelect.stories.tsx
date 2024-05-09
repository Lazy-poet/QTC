import type { Meta, StoryObj } from "@storybook/react";
import { withMaxWidthDecorator } from "../../../../.storybook/decorators";
import MuiSelect from "./MuiSelect";
import { useArgs } from "@storybook/preview-api";
import { SelectChangeEvent } from "@mui/material/Select";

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
    value: "",
  },
  argTypes: {},
};

type Story = StoryObj<typeof MuiSelect>;

export const Default: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();

    const onChange = (e: SelectChangeEvent) => {
      const { value } = e.target;
      updateArgs({ success: value.length, value });
    };
    return <MuiSelect {...args} onChange={onChange} />;
  },
};

export const DisabledOptions: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();

    const disabledOptions = options.map((option) => ({
      ...option,
      disabled: true,
    }));

    return <MuiSelect {...args} options={disabledOptions} />;
  },
};
export default meta;
