import type {Meta, StoryObj} from "@storybook/react";
import PdfDownload from "./PdfDownload";

const meta: Meta<typeof PdfDownload> = {
    title: 'Components/Pdf Download',
    component: PdfDownload,
    tags: ['autodocs'],
    args: {
        filename: 'Privacy Policy',
        size: '90 KB',
        pages: 4,
        href: '#'
    }

}
export const Default: StoryObj<typeof PdfDownload> = {
    render: args => <PdfDownload {...args} />
}
export default meta;