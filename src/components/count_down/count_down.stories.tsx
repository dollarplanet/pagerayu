import {Meta, StoryObj} from "@storybook/react";
import CountDown from "@/components/count_down/count_down";

const meta: Meta<typeof CountDown> = {
  title: "Components/CountDown",
  component: CountDown,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    static: true,
  },
};

export const Normal: Story = {
  args: {
    static: true,
    dateStamp: Date.now() + 3600000,
  },
};

export const Elapsed: Story = {
  args: {
    static: true,
    dateStamp: Date.now() - 3600000,
  },
};

export const Styled: Story = {
  args: {
    static: true,
    className: "font-bold text-red-800/50",
    dateStamp: Date.now() + 3600000,
  },
};
