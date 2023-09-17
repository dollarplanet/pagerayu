import {Meta} from "@storybook/react";
import InputSuccessMessage from "@/components/input_success_message/input_success_message";

const meta: Meta<typeof InputSuccessMessage> = {
  title: "Components/InputSuccessMessage",
  component: InputSuccessMessage,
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

