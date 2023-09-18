import {Meta} from "@storybook/react";
import {QuoteBox} from "@/invitations/luxury_moment/quote_box/quote_box";

const meta: Meta<typeof QuoteBox> = {
  title: "Invitations/Luxury Moment/QuoteBox",
  component: QuoteBox,
  parameters: {
    backgrounds: {
      default: "sky",
    },
  },
  decorators: [
    (Storie) => (
      <div className="mt-60 relative">
        <Storie />
      </div>
    ),
  ],
};

export default meta;
type Story = typeof meta;

export const DecorClockwise: Story = {
  args: {
    children: "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
    decor: "/decor_1.png",
    clockwise: true,
  },
};

export const DecorNonClockwise: Story = {
  args: {
    children: "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
    decor: "/decor_1.png",
    clockwise: false,
  },
};

export const Short: Story = {
  args: {
    children: "Assalamualaikum Wr.Wb",
    decor: "/decor_1.png",
    clockwise: false,
  },
};

export const NonDecor: Story = {
  args: {
    children: "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
    clockwise: false,
  },
};
