import type { Meta, StoryObj } from "@storybook/react";
import Typography from "./Typography";

const sampleText =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi non quis exercitationem culpa nesciunt nihil aut nostrum explicabo reprehenderit optio amet ab temporibus asperiores quasi cupiditate. Voluptatum ducimus voluptates voluptas";

const meta: Meta<typeof Typography> = {
  title: "Components/Typography",
  component: Typography,
  tags: ["autodocs"],
  args: {
    text: sampleText,
    font: "text-3xl",
    fontWeight: "font-bold",
    color: "text-gray-500",
  },
};

type Story = StoryObj<typeof Typography>;

const renderTypography: Story["render"] = (args) => <Typography {...args} />;

export const Default: Story = {
  render: renderTypography,
};

export const HomepageH1: Story = {
  render: renderTypography,
  args: {
    text: sampleText,
    font: "text-3xl",
    fontWeight: "font-extrabold",
    color: "text-gray-900",
    fontFamily: "inter",
  },
};

export const HompageH2: Story = {
  render: renderTypography,
  args: {
    text: sampleText,
    font: "text-3xl",
    fontWeight: "font-extrabold",
    color: "text-gray-900",
    fontFamily: "system-ui",
  },
};

export const HomepageSubheader: Story = {
  render: renderTypography,
  args: {
    text: sampleText,
    font: "text-xl",
    fontWeight: "font-normal",
    color: "text-gray-500",
    fontFamily: "sans-serif",
  },
};

export const Subheader: Story = {
  render: renderTypography,
  args: {
    text: sampleText,
    font: "text-5xl",
    fontWeight: "font-extrabold",
    color: "text-gray-900",
    fontFamily: "system-ui",
  },
};

export const StepSubHeader: Story = {
  render: renderTypography,
  args: {
    text: sampleText,
    font: "text-lg",
    fontWeight: "font-normal",
    color: "text-gray-500",
    fontFamily: "ui-sans-serif",
  },
};

export const InputLabel: Story = {
  render: renderTypography,
  args: {
    text: sampleText,
    font: "text-lg",
    fontWeight: "font-bold",
    color: "text-gray-600",
    fontFamily: "inter",
  },
};

export const InputPlaceholder: Story = {
  render: renderTypography,
  args: {
    text: sampleText,
    font: "text-lg",
    fontWeight: "font-normal",
    color: "text-red-500",
    fontFamily: "sans-serif",
  },
};
export default meta;
