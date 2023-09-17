import {Meta} from "@storybook/react";
import NavigatorIcon from "@/components/floating_navigator/navigator_icon";
import {BiSolidBookReader} from "react-icons/bi";

const meta: Meta<typeof NavigatorIcon> = {
  title: "Components/NavigatorIcon",
  component: NavigatorIcon,
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
};

export default meta;
type Story = typeof meta;

function Child() {
  return <BiSolidBookReader />;
}

export const Default: Story = {
  args: {
    children: <Child />,
    href: "",
    selected: false,
    color: "bg-emerald-700",
  },
};

export const Blue: Story = {
  args: {
    children: <Child />,
    href: "",
    selected: true,
    color: "bg-blue-700",
  },
};

export const Orange: Story = {
  args: {
    children: <Child />,
    href: "",
    selected: true,
    color: "bg-orange-700",
  },
};

export const Desktop: Story = {
  args: {
    children: <Child />,
    href: "",
    selected: true,
    color: "bg-red-700",
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};

