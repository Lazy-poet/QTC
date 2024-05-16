import type {Meta, StoryObj} from "@storybook/react";
import InputHelper from "./InputHelper";

const meta: Meta<typeof InputHelper> = {
    title: 'Styles/Typography/Input Helper',
    tags: ['autodocs'],
    component: InputHelper,
    args: {
        text: 'This is an helper text',
    },
    argTypes: {
        children: {
            control: false
        },
        error: {
            control: false
        },
        success: {
            control: false
        }
    }

}

export const Default: StoryObj<typeof InputHelper> = {
    render: args => <InputHelper {...args} />,
}
export const Error: StoryObj<typeof InputHelper> = {
    render: args => <InputHelper {...args} error />,
    argTypes: {
        error: {
            control: false
        },
        success: {
            control: false
        }
    }
}

export default meta