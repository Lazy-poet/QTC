import type {Meta, StoryObj,} from "@storybook/react";
import SignatureBox from "./SignatureBox";
import {withMaxWidthDecorator} from "../../../../.storybook/decorators";
import {useArgs, useEffect} from '@storybook/preview-api'

const meta: Meta<typeof SignatureBox> = {
    title: 'Form/Signature Box',
    component: SignatureBox,
    tags: ['autodocs'],
    decorators: [withMaxWidthDecorator],
    args: {
        label: "Please sign below",
        username: "John C. Doe"
    },
    argTypes: {
        helper: {
            control: false
        }
    }
}

export const Default: StoryObj<typeof SignatureBox> = {

    render: (args,  { globals: { theme } }) => {
        const [, updateArgs] = useArgs();

        useEffect(() => {
            updateArgs({ theme: theme === "light" ? 0 : 1 });
        }, [theme]);
        const onChange = (d: string) => {
            updateArgs({success: !!d, error: !d, value: d})
        }
        return <SignatureBox {...args} onChange={onChange}/>
    }
}
export default meta