import type { Meta, StoryObj } from "@storybook/react";
import { withMaxWidthDecorator } from "../../../../.storybook/decorators";
import { useArgs, useEffect } from "@storybook/preview-api";
import CreatableSelect from "./CreatableSelect";

const options = ["Option 1", "Option 2", "Option 3"].map((opt) => ({
  label: opt,
  value: opt,
}));
const meta: Meta<typeof CreatableSelect> = {
  title: "Form/Select/Creatable Select",
  component: CreatableSelect,
  decorators: [withMaxWidthDecorator],
  tags: ["autodocs"],
  args: {
    options,
    label: "Select an option",
    handleFieldError: () => {},
    handleChange: () => {},
  },
  argTypes: {
    theme: {
      table: {
        disable: true,
      },
    },
    value: {
      table: {
        disable: true,
      },
    },
  },
};

type Story = StoryObj<typeof CreatableSelect>;

export const Default: Story = {
  render: (args, { globals: { theme } }) => {
    const [_, updateArgs] = useArgs();

    useEffect(() => {
      updateArgs({ theme: theme === "light" ? 0 : 1 });
    }, [theme]);

    const handleChange = (values: string[]) => {
      updateArgs({ success: !!values.length, error: !values.length });
    };
    return <CreatableSelect {...args} handleChange={handleChange} />;
  },
};

export default meta;
