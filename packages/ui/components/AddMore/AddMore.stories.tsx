import type {StoryObj, Meta} from "@storybook/react";
import AddMore from "./AddMore";
const meta: Meta<typeof AddMore> = {
    title: "Components/Add More",
    component: AddMore,
    tags: ['autodocs'],
    args: {
        label: 'Add More',
        onClick: () => {},
    },
    argTypes: {
        label: {
            control: false
        },
        disabled: {
            control: false
        },
        onClick: {
            control: false
        }
    }
}

type Story = StoryObj<typeof AddMore>
export const Default: Story = {
render: args => <AddMore {...args} disabled={false} />
}
export const Disabled: Story = {
render: args => <AddMore {...args} disabled label={"Can't add more"} />,
}
export default meta