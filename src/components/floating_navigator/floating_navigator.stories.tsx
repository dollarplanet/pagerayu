import {Meta} from "@storybook/react";
import FloatingNavigator from "@/components/floating_navigator/floating_navigator";

const meta: Meta<typeof FloatingNavigator> = {
  title: "Components/FloatingNavigator",
  component: FloatingNavigator,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    selected: 1,
    selectedColor: "bg-emerald-700",
    bg: "bg-emerald-800",
  },
};

export const Red: Story = {
  args: {
    selected: 1,
    selectedColor: "bg-red-700",
    bg: "bg-red-800",
  },
};

export const First: Story = {
  args: {
    selected: 0,
    selectedColor: "bg-red-700",
    bg: "bg-red-800",
  },
};

export const Last: Story = {
  args: {
    selected: 4,
    selectedColor: "bg-red-700",
    bg: "bg-red-800",
  },
};

export const Desktop: Story = {
  args: {
    selected: 1,
    selectedColor: "bg-emerald-700",
    bg: "bg-emerald-800",
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
  decorators: [
    function(Storys) {
      return (
        <div className="relative w-full h-[100dvh]">
          <div className="w-[500px] bg-red-500 h-full absolute right-0 top-0" />
          <Storys />
        </div>
      );
    },
  ],
};
