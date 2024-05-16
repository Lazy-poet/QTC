import type {Meta, StoryObj,} from "@storybook/react";
import AddressCard from "./AddressCard";
import {withMaxWidthDecorator} from "../../../../.storybook/decorators";

const meta: Meta<typeof AddressCard> = {
    title: 'Components/Address Card',
    component: AddressCard,
    tags: ['autodocs'],
    decorators: [withMaxWidthDecorator],
    args: {
        address: '17 Aspen Court, Ewloe, Deeside',
        postCode: 'CH5 3UX'
    },
    argTypes: {
        onClear: {
            control: false
        }
    }
}

export const Default: StoryObj<typeof AddressCard> = {
    render: args => <AddressCard {...args} />
}
export default meta