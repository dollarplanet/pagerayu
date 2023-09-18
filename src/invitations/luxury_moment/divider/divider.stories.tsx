import {Meta} from "@storybook/react";
import {Divider} from "@/invitations/luxury_moment/divider/divider";

const meta: Meta<typeof Divider> = {
  title: "Invitations/Luxury Moment/Divider",
  component: Divider,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    image: "/divider.png",
  },
};
