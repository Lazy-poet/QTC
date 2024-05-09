import { Meta, StoryObj } from "@storybook/react";
import { TextInput } from "flowbite-react";
import { withMaxWidthDecorator } from "../../../../.storybook/decorators";
import CurrencyTextField from "./CustomCurrencyField";
const meta: Meta<typeof CurrencyTextField> = {
  title: "Components/Currency Text Field",
  component: CurrencyTextField,
  decorators: [withMaxWidthDecorator],
  tags: ["autodocs"],
  args: {
    name: "currency",
    id: "currency",
    label: "Total amount received",
    placeholder: " ",
    currencySymbol: "￡",
    helper: "Please enter the total PPI refund amount.",
    error: false,
    success: false,
  },
  argTypes: {},
};

type Story = StoryObj<typeof CurrencyTextField>;

export const Default: Story = {
  render: (args) => <CurrencyTextField {...args} />,
};

export default meta;
