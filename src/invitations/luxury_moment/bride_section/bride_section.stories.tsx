import {Meta} from "@storybook/react";
import {BrideSection} from "@/invitations/luxury_moment/bride_section/bride_section";
import {Bride} from "@/models/bride";

const meta: Meta<typeof BrideSection> = {
  title: "Invitations/Luxury Moment/BrideSection",
  component: BrideSection,
};

export default meta;
type Story = typeof meta;

const man: Bride = {
  forms: {
    ayah: {
      value: "Budiharto",
    },
    ibu: {
      value: "Susi Wahyuningsih",
    },
    foto: {
      value: "/dana.png",
    },
    panggilan: {
      value: "Ardi",
    },
  },
};

const woman: Bride = {
  forms: {
    ayah: {
      value: "Budiharto",
    },
    ibu: {
      value: "Susi Wahyuningsih",
    },
    foto: {
      value: "/dana.png",
    },
    panggilan: {
      value: "Jeni",
    },
  },
};

export const Man: Story = {
  args: {
    data: man,
    isMan: true,
    frame: "/frame_pengantin.png",
  },
};

export const Woman: Story = {
  args: {
    data: woman,
    isMan: false,
    frame: "/frame_pengantin.png",
  },
};
