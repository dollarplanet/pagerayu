import {Meta} from "@storybook/react";
import InvitationCard from "@/components/invitation_card/invitation_card";
import {Timestamp} from "firebase/firestore";

const meta: Meta<typeof InvitationCard> = {
  title: "Components/InvitationCard",
  component: InvitationCard,
};

export default meta;
type Story = typeof meta;

export const Paid: Story = {
  args: {
    data: {
      namaPria: "Budi Hartono",
      namaWanita: "Putri Hartono",
      expiredDate: Timestamp.now(),
      paid: true,
    },
    url: "dev",
  },
};

export const PaidDesktop: Story = {
  args: {
    data: {
      namaPria: "Budi Hartono",
      namaWanita: "Putri Hartono",
      expiredDate: Timestamp.now(),
      paid: true,
    },
    url: "dev",
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};

export const NotPaid: Story = {
  args: {
    data: {
      customerName: "Budi Hartono",
      expiredDate: Timestamp.now(),
      paid: false,
    },
    url: "dev",
  },
};

export const NotPaidDesktop: Story = {
  args: {
    data: {
      customerName: "Budi Hartono",
      expiredDate: Timestamp.now(),
      paid: false,
    },
    url: "dev",
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};
