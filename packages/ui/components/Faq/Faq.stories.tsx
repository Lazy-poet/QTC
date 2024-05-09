import type { Meta, StoryObj } from "@storybook/react";
import Faq, { Accordion } from "./Faq";
const meta: Meta<typeof Faq> = {
  title: "Components/FAQ",
  component: Faq,
  tags: ["autodocs"],
};

type Story = StoryObj<typeof Faq>;

export const questions = [
  {
    title: "Why can I claim a tax refund on my PPI payout?",
    body: "You can claim a tax refund on your PPI payout because the interest paid on the compensation by the lender is subject to income tax. As a result, you are entitled to a tax refund on the interest paid, which is calculated based on the statutory interest rate set by HMRC.",
  },
  {
    title: "How do I claim my tax refund on my PPI payout?",
    body: "To claim your tax refund on your PPI payout, you can complete our online form. Our team of experts will handle the entire process, from gathering the necessary information to submitting your claim to HMRC.",
  },
];

export const Default: Story = {
  render: (args) => <Faq questions={questions} />,
};

export default meta;
