import type {Meta, StoryObj} from "@storybook/react";
import Divider from "./Divider";

const meta: Meta<typeof Divider> = {
    title: "Components/Divider",
    component: Divider,
    tags: ["autodocs"],
    args: {},
    argTypes: {
        children: {
            control: false,
        },
    },
};

type Story = StoryObj<typeof Divider>;

export const Default: Story = {
    render: (args) => {
        return (
            <div className={'text-center'}>
                <Divider>OR</Divider>
            </div>

        );
    },
};

export default meta;
