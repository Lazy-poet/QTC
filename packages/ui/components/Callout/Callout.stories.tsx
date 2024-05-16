import type {Meta, StoryObj,} from "@storybook/react";
import Callout from "./Callout";
import {withMaxWidthDecorator} from "../../../../.storybook/decorators";

const meta: Meta<typeof Callout> = {
    title: 'Components/Callout Card',
    component: Callout,
    tags: ['autodocs'],
    decorators: [withMaxWidthDecorator],
    args: {
content: <><p className="text-base py-1 ">Your refund could be</p>
    <h2 className="text-[40px] leading-10 font-semibold py-2.5 ">
        <span className="text-2xl -mt-2">£</span>
        {85.00}
    </h2></>
    },
    argTypes: {
        content: {
            control: false
        }
    }
}

export const Default: StoryObj<typeof Callout> = {
    render: args => <Callout {...args} />
}
export default meta