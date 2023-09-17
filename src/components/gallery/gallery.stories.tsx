import {Meta} from "@storybook/react";
import Gallery from "@/components/gallery/gallery";

const meta: Meta<typeof Gallery> = {
  title: "Components/Gallery",
  component: Gallery,
};

export default meta;
type Story = typeof meta;

export const Empty: Story = {
  args: {
    photos: [],
  },
};

export const Undefined: Story = {
  args: {},
};

export const Normal: Story = {
  args: {
    photos: [
      "/dana.png",
      "/dana.png",
      "/dana.png",
      "/dana.png",
      "/dana.png",
      "/dana.png",
      "/dana.png",
      "/dana.png",
    ],
  },
};
