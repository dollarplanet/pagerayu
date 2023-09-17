import {Meta} from "@storybook/react";
import SingleTextInputForm from "@/components/single_text_input_form/single_text_input_form";

const meta: Meta<typeof SingleTextInputForm> = {
  title: "Components/SingleTextInputForm",
  component: SingleTextInputForm,
};

export default meta;
type Story = typeof meta;

const validator = {
  empty: function(value: string) {
    if (value.length == 0) return "Email harus di isi";
  },
  notValid: function(value: string) {
    if (!value.match(/^\w+([.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/)) return "Email tidak valid";
  },
};

export const Default: Story = {
  args: {
    buttonLabel: "Button Label",
    dataLabel: "data",
    hint: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    label: "Lorem Ipsum",
    onSubmit: async () => {
      await new Promise((resolve) => {
        return setTimeout(resolve, 3000);
      });
    },
    placeholder: "Lorem ipsum dolor sit amet",
    validator: validator,
  },
};
