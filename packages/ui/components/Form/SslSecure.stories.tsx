import type {Meta, StoryObj} from "@storybook/react";
import SslSecure from "./SslSecure";

const meta: Meta<typeof SslSecure> = {
    title: 'Components/SSL Secure',
    component: SslSecure,
}

export const Default: StoryObj<typeof SslSecure> = {
    render: _=> <SslSecure />
}

export default meta