import {Meta} from "@storybook/react";
import ScrollHint from "@/components/scroll_hint/scroll_hint";
import {createRef} from "react";

const meta: Meta<typeof ScrollHint> = {
  title: "Components/ScrollHint",
  component: ScrollHint,
  parameters: {
    backgrounds: {
      default: "sky",
    },
  },
};

export default meta;
type Story = typeof meta;

export const Show: Story = {
  args: {
    scrollRef: createRef<HTMLDivElement>(),
    show: true,
  },
};

export const Hide: Story = {
  args: {
    scrollRef: createRef<HTMLDivElement>(),
    show: false,
  },
};

