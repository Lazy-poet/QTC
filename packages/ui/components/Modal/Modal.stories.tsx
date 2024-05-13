import type { Meta, StoryObj } from "@storybook/react";
import BaseModal from "./BaseModal";
import { useArgs } from "@storybook/preview-api";

const meta: Meta<typeof BaseModal> = {
  title: "Components/Modal",
  component: BaseModal,
  tags: ["autodocs"],
  argTypes: {
    body: {
      control: "text",
    },
  },
};

export const Base: StoryObj<typeof BaseModal> = {
  render: (args) => {
    const [, updateArgs] = useArgs();
    return (
      <>
        <button
          className="w-fit p-2 bg-gray-600 rounded text-white"
          onClick={() => {
            updateArgs({ show: true });
          }}
        >
          Show Modal
        </button>
        <BaseModal {...args} onClose={() => updateArgs({ show: false })} />
      </>
    );
  },
  args: {
    title: "Base Modal",
    body: (
      <>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates
        architecto, eveniet rem a deserunt quae dignissimos tempore enim culpa
        dolor harum, aut cumque quam quasi accusantium maxime error ipsa quos?
        <br />
        <br />
        Voluptas saepe, porro maxime sunt blanditiis perspiciatis minus dolores
        distinctio voluptatum optio illum architecto aliquam libero soluta!
        Dolor provident sequi consequuntur molestiae molestias quis labore eius.
        <br />
        <br />
        Nesciunt illum deserunt facilis? Ut nihil ipsam doloribus dicta
        voluptatem porro sint expedita. Perspiciatis molestiae neque aliquid
        magni culpa fugiat ea perferendis consequatur beatae, alias quasi facere
        obcaecati excepturi rerum repellendus ullam dolorum expedita! Eos eaque
        sapiente quidem quasi culpa cumque est deleniti officiis suscipit,
        dolorum illo, nostrum eum neque iure voluptate? Dicta sequi quia sint
        asperiores, libero numquam consequatur itaque facilis cupiditate quasi.
      </>
    ),
    onClose: () => {},
  },
};

export default meta;
