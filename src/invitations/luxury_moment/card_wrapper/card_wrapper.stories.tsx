import {Meta} from "@storybook/react";
import {CardWrapper} from "@/invitations/luxury_moment/card_wrapper/card_wrapper";

const meta: Meta<typeof CardWrapper> = {
  title: "Invitations/Luxury Moment/CardWrapper",
  component: CardWrapper,
  decorators: [
    (Storie) => (
      <div className="px-8 pt-16">
        <Storie />
      </div>
    ),
  ],
};

export default meta;
type Story = typeof meta;

const child = (
  <>
    <p>Testing description</p>
    <p className="text-[10px] mt-4">Dari <span className="font-bold text-xs">Nadia</span> - 21 Agu 2022</p></>
);

export const Right: Story = {
  args: {
    decorator: "/decor_2_luxmom.png",
    onRight: true,
    children: child,
  },
};

export const Left: Story = {
  args: {
    decorator: "/decor_2_luxmom.png",
    children: child,
  },
};
