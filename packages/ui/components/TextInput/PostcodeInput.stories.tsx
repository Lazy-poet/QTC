import type {Meta, StoryObj} from "@storybook/react";
import PostcodeInput from "./PostcodeInput";
import {withMaxWidthDecorator} from "../../../../.storybook/decorators";
import { useArgs, useState } from '@storybook/preview-api'
import {isValid, parse} from "postcode";
const meta: Meta<typeof PostcodeInput> = {
    title: 'Form/Postcode Input',
    component: PostcodeInput,
    tags: ['autodocs'],
    decorators: [withMaxWidthDecorator],
    args: {
        label: 'Postcode',
        placeholder: 'e.g. W8 5TT',
        onSearch: () => {},
        onChange: event => () => {}
    },
    argTypes: {
        onSearch: {
            control: false
        },
        helper:  {
            control: false
        },
    }

}

export const Default: StoryObj<typeof PostcodeInput> = {
    render: args => {
        const [, updateArgs] = useArgs()
        const [focus, setFocus] = useState(false)


        const handleSearch = () => {
            if (!isValid(args.value  as string || '')){
                return
            }
            updateArgs({showPulse: false, loading: true})
            setTimeout(() => updateArgs({loading: false, success: true,  error: false}), 3000)
        }

        const handleChange= (e: any) => {
            let value = e.target.value || ''
            value = value.substr(0, 8).replace('.', '')
            if (isValid(value.trim())) {
                value = parse(value.trim()).postcode!
            }
            updateArgs({error: !focus && !isValid(value),  success: false, value, showPulse: isValid(value)})
        }
        return <PostcodeInput {...args} onChange={handleChange} onSearch={handleSearch} onFocus={() => {
            setFocus(true)
            updateArgs({error: false,  success: false})
        }} onBlur={() => {
            setFocus(false)
            updateArgs({error: !isValid(args.value as string || '')})
        }} />
    }
}

export default meta