import {Meta} from "@storybook/react";
import SidebarItem from "@/components/sidebar_item/sidebar_item";
import {BiAccessibility} from "react-icons/bi";

const meta: Meta<typeof SidebarItem> = {
  title: "Components/SidebarItem",
  component: SidebarItem,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    children: "Test Item",
    href: "",
    icon: <BiAccessibility />,
    onClick: function() { },
  },
};
