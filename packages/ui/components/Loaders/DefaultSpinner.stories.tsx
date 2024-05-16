import type {Meta, StoryObj} from "@storybook/react";
import DefaultSpinner from "./DefaultSpinner";

const meta: Meta<typeof DefaultSpinner> = {
    title: 'Components/Loaders/Default Spinner',
    component: DefaultSpinner,
    tags: ['autodocs'],

}

export const Default: StoryObj<typeof DefaultSpinner> = {
    render: _ => <DefaultSpinner />,
}

export default meta