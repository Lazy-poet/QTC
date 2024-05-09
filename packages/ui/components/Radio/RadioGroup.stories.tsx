import type { Meta, StoryObj } from "@storybook/react";
import RadioGroup from "./RadioGroup";
import Radio, { Props } from "./Radio";
import { useState } from "@storybook/preview-api";
import { Default as DefaultRadio } from "./Radio.stories";
import InputHelper from "../Form/InputHelper";
import {withMaxWidthDecorator} from "../../../../.storybook/decorators";

const meta: Meta<typeof RadioGroup> = {
  title: "Form/Radio/Radio Group",
  component: RadioGroup,
  tags: ["autodocs"],
  args: {},
  argTypes: {
    label: {
      control: "text",
    },
    error: {
      control: false,
    },
    success: {
      control: false,
    },
    children: {
      control: false,
    },
    helper: {
      control: false,
    },
  },
  decorators: [withMaxWidthDecorator],

};

type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<number | null>(null);
    return (
      <RadioGroup {...args} success={!!selected}>
        <Radio
          {...(DefaultRadio.args as Props)}
          onChange={() => setSelected(1)}
          checked={selected === 1}
          label="Checkbox 1"
        />
        <Radio
          {...(DefaultRadio.args as Props)}
          onChange={() => setSelected(2)}
          checked={selected === 2}
          label="Checkbox 2"
        />
        <Radio
          {...(DefaultRadio.args as Props)}
          onChange={() => setSelected(3)}
          checked={selected === 3}
          label="Checkbox 3"
        />
      </RadioGroup>
    );
  },
  args: {
    label: "Default Radio Group",
  },
};
export const Error: Story = {
  render: (args) => {
    return (
      <RadioGroup {...args} error>
        <Radio
          {...(DefaultRadio.args as Props)}
          onChange={() => {}}
          error
          label="Checkbox 1"
        />
        <Radio
          {...(DefaultRadio.args as Props)}
          onChange={() => {}}
          error
          label="Checkbox 2"
        />
        <Radio
          {...(DefaultRadio.args as Props)}
          onChange={() => {}}
          error
          label="Checkbox 3"
        />
      </RadioGroup>
    );
  },
  args: {
    label: "Default Radio Group",
    helper: <InputHelper error text="Please select an option" />,
  },
};

export default meta;
