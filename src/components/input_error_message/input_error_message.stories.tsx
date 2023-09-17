import {Meta} from "@storybook/react";
import InputErrorMessage from "@/components/input_error_message/input_error_message";

const meta: Meta<typeof InputErrorMessage> = {
  title: "Components/InputErrorMessage",
  component: InputErrorMessage,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    children: "Error message for input",
  },
};

export const Styled: Story = {
  args: {
    className: "italic",
    children: "Error message for input",
  },
};

