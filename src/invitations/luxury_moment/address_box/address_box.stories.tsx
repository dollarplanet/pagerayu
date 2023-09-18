import {Meta} from "@storybook/react";
import {AddressBox} from "@/invitations/luxury_moment/address_box/address_box";
import {Timestamp} from "firebase/firestore";

const meta: Meta<typeof AddressBox> = {
  title: "Invitations/Luxury Moment/AddressBox",
  component: AddressBox,
  parameters: {
    backgrounds: {
      default: "sky",
    },
  },
};

export default meta;
type Story = typeof meta;

export const WithDecor: Story = {
  args: {
    address: "Jalan cendrawasih no 13",
    date: Timestamp.now(),
    title: "Pernikahan",
    decor: "/decor_2_luxmom.png",
  },
};

export const WithoutDecor: Story = {
  args: {
    address: "Jalan cendrawasih no 13",
    date: Timestamp.now(),
    title: "Pernikahan",
  },
};

export const Long: Story = {
  args: {
    address: "Jalan cendrawasih no 13 RT 01 RW 03 Kecamatan Cilincing, Jakarta Utara",
    date: Timestamp.now(),
    title: "Pernikahan",
    decor: "/decor_2_luxmom.png",
  },
};
