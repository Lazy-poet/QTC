import type { Meta, StoryObj } from "@storybook/react";
import TextInput from "./TextInput";
import { ChangeEvent, FocusEvent } from "react";
import { useArgs } from "@storybook/preview-api";
import { validateEmail } from "@qtc-repo/common/utils";
import { withMaxWidthDecorator } from "../../../../.storybook/decorators";

const meta: Meta<typeof TextInput> = {
  title: "Form/Text Input",
  component: TextInput,
  decorators: [withMaxWidthDecorator],
  tags: ["autodocs"],
  args: {
    label: "Next",
    loading: false,
    placeholder: "Enter text here",
  },
  argTypes: {
    icon: {
      control: "select",
    },
    sectionId: {
      control: "text",
    },
    helper: {
      control: "text",
    },
  },
};

type Story = StoryObj<typeof TextInput>;

export const EmailInput: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();

    const handleBlur = async (e: FocusEvent<HTMLInputElement>) => {
      updateArgs({ loading: true });
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const valid = validateEmail(e.target.value);
      updateArgs({ loading: false, error: !valid, success: valid });
    };
    return <TextInput {...args} onBlur={handleBlur} />;
  },
  args: {
    placeholder: "Enter your email",
    icon: (
      <svg
        aria-hidden="true"
        className={`w-5 h-5 text-gray-500 dark:text-gray-400`}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
      </svg>
    ),
    label: "Email address",
    name: "email",
    id: "email",
  },
};

export const PhoneInput: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
      let { name, value } = e.target;
      value = value.slice(0, 11).replace(/\D/g, "");
      updateArgs({ value });
      if (value.length === 11 && value.startsWith("07")) {
        updateArgs({ success: true, error: false });
      } else {
        updateArgs({ success: false, error: true });
      }
    };
    return <TextInput {...args} onChange={handleInputChange} />;
  },
  args: {
    placeholder: "07123 456789",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="currentColor"
        className={`w-5 h-5 text-gray-500 dark:text-gray-400`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M2 3C2 2.73478 2.10536 2.48043 2.29289 2.29289C2.48043 2.10536 2.73478 2 3 2H5.153C5.38971 2.00011 5.6187 2.08418 5.79924 2.23726C5.97979 2.39034 6.10018 2.6025 6.139 2.836L6.879 7.271C6.91436 7.48222 6.88097 7.69921 6.78376 7.89003C6.68655 8.08085 6.53065 8.23543 6.339 8.331L4.791 9.104C5.34611 10.4797 6.17283 11.7293 7.22178 12.7782C8.27072 13.8272 9.52035 14.6539 10.896 15.209L11.67 13.661C11.7655 13.4695 11.9199 13.3138 12.1106 13.2166C12.3012 13.1194 12.5179 13.0859 12.729 13.121L17.164 13.861C17.3975 13.8998 17.6097 14.0202 17.7627 14.2008C17.9158 14.3813 17.9999 14.6103 18 14.847V17C18 17.2652 17.8946 17.5196 17.7071 17.7071C17.5196 17.8946 17.2652 18 17 18H15C7.82 18 2 12.18 2 5V3Z" />
      </svg>
    ),
    label: "Mobile telephone number",
    name: "phone",
    id: "phone",
  },
};

export const NameInput: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
      let { name, value } = e.target;
      value = value
        .replace(/\s+(\S)/g, "-$1") //replace spaces with '-'
        .replace(/-+/g, "-") //enforce the occurence of only one consecutive hyphen
        .replace(/[^a-z\-\s]/gi, "")
        .replace(/^-+/, "");
      value = value.charAt(0).toUpperCase() + value.slice(1);
      updateArgs({ value });
      if (value.length > 1) {
        updateArgs({ success: true, error: false });
      } else {
        updateArgs({ success: false, error: true });
      }
    };
    return <TextInput {...args} onChange={handleInputChange} />;
  },
  args: {
    placeholder: "e.g. Joe",
    label: "First name(s)",
    name: "firstName",
    id: "firstName",
  },
};

export const InsuranceInput: Story = {
  render: (args) => {
    const [_, updateArgs] = useArgs();
    const handleChange = function (e: ChangeEvent<HTMLInputElement>) {
      //accept only letters and numbers
      let { name, value } = e.target;
      value = value.toUpperCase().trim().replace(/-/g, "");
      const regex = /^[A-Z]{0,2}$|^[A-Z]{2}\d{1,6}$|^[A-Z]{2}\d{6}[A-Z]{1}$/;
      if (value.length && !regex.test(value)) {
        updateArgs({ error: true, success: false });
        return;
      }
      value = value.split("").reduce((result, val, i) => {
        if (i % 2 === 1 && i !== value.length - 1) result += val + "-";
        else result += val;
        return result;
      }, "");
      updateArgs({ value });
      if (value.length === 13) {
        updateArgs({ error: false, success: true });
      } else {
        updateArgs({ error: true, success: false });
      }
    };
    return <TextInput {...args} onChange={handleChange} />;
  },

  args: {
    placeholder: "e.g. AB123456C",
    icon: (
      <svg
        className={`w-5 h-5 text-gray-500 dark:text-gray-400`}
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 18 20"
      >
        <path d="m17.351 3.063-8-3a1.009 1.009 0 0 0-.7 0l-8 3A1 1 0 0 0 0 4a19.394 19.394 0 0 0 8.47 15.848 1 1 0 0 0 1.06 0A19.394 19.394 0 0 0 18 4a1 1 0 0 0-.649-.937Zm-3.644 4.644-5 5A1 1 0 0 1 8 13c-.033 0-.065 0-.1-.005a1 1 0 0 1-.733-.44l-2-3a1 1 0 0 1 1.664-1.11l1.323 1.986 4.138-4.138a1 1 0 0 1 1.414 1.414h.001Z" />
      </svg>
    ),
    label: "National Insurance number",
    name: "insurance",
    id: "insurance",
  },
};

export default meta;
