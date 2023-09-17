import {Meta} from "@storybook/react";
import GiftBox from "@/components/gift_box/gift_box";

const meta: Meta<typeof GiftBox> = {
  title: "Components/GiftBox",
  component: GiftBox,
};

export default meta;
type Story = typeof meta;

export const Normal: Story = {
  args: {
    data: {
      atasNama: {
        value: "Budi Gunawan",
      },
      nomor: {
        value: "892378943",
      },
      pembayaran: {
        value: {
          logo: "/dana.png",
          name: "Dana",
        },
      },
    },
  },
};

export const VeryLongName: Story = {
  args: {
    data: {
      ...Normal.args!.data!,
      atasNama: {
        value: "Budi Gunawan Sentosa Sejahtera Selamanya",
      },
    },
  },
};
