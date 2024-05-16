import type {Meta, StoryObj} from "@storybook/react";
import LinearBuffer from "./LinearBuffer";

const meta: Meta<typeof LinearBuffer> = {
    title: 'Components/Loaders/Linear Buffer',
    component: LinearBuffer,
    tags: ['autodocs'],
    args: {
        timer: 5000,
        loop: true
    }
}

export const Default: StoryObj<typeof LinearBuffer> = {
    render: args=> <LinearBuffer {...args} />,
}

export default meta