import {Meta} from "@storybook/react";
import HeaderBar from "@/components/header_bar/header_bar";

const meta: Meta<typeof HeaderBar> = {
  title: "Components/HeaderBar",
  component: HeaderBar,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    menuOnClick: function() { },
  },
};

export const Desktop: Story = {
  args: {
    menuOnClick: function() { },
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};
