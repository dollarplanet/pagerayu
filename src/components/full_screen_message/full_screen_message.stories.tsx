import {Meta} from "@storybook/react";
import FullScreenMessage from "@/components/full_screen_message/full_screen_message";

const meta: Meta<typeof FullScreenMessage> = {
  title: "Components/FullScreenMessage",
  component: FullScreenMessage,
};

export default meta;
type Story = typeof meta;

export const Loading: Story = {
  args: {
    children: "Message",
    messageType: "loading",
  },
};

export const Warning: Story = {
  args: {
    children: "Message",
    messageType: "warning",
  },
};

export const Invitation: Story = {
  args: {
    children: "Message",
    messageType: "invitation",
  },
};

export const Empty: Story = {
  args: {
    messageType: "invitation",
  },
};

export const LongMessage: Story = {
  args: {
    children: "This long message just for example",
    messageType: "loading",
  },
};

export const Desktop: Story = {
  args: {
    children: "Message",
    messageType: "loading",
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};
