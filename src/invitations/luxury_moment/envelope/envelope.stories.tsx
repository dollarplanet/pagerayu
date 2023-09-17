import {Meta} from "@storybook/react";
import {Envelope} from "@/invitations/luxury_moment/envelope/envelope";
import {Bride} from "@/models/bride";

const meta: Meta<typeof Envelope> = {
  title: "Invitations/Luxury Moment/Envelope",
  component: Envelope,
};

export default meta;
type Story = typeof meta;

const man: Bride = {
  ayah: {
    value: "Budiharto",
  },
  ibu: {
    value: "Susi Wahyuningsih",
  },
  foto: {
    value: "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Ffoto_pria.jpg?alt=media&token=13412c7f-de6e-45d4-89a9-6b46aa3ece59",
  },
  nama: {
    value: "Ardiansyah",
  },
  panggilan: {
    value: "Ardi",
  },
};

const woman: Bride = {
  ayah: {
    value: "Budiharto",
  },
  ibu: {
    value: "Susi Wahyuningsih",
  },
  foto: {
    value: "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Ffoto_pria.jpg?alt=media&token=13412c7f-de6e-45d4-89a9-6b46aa3ece59",
  },
  nama: {
    value: "Jeni Yunianti",
  },
  panggilan: {
    value: "Jeni",
  },
};

export const Mobile: Story = {
  args: {
    cover: "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fmain.png?alt=media&token=86c2b522-f468-48c6-a38f-e27056d05192",
    onClick: () => { },
    opened: false,
    title: "UNDANGAN PERNIKAHAN",
    brides: [man, woman],
  },
};

export const Desktop: Story = {
  args: {
    cover: "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fmain.png?alt=media&token=86c2b522-f468-48c6-a38f-e27056d05192",
    onClick: () => { },
    opened: false,
    title: "UNDANGAN PERNIKAHAN",
    brides: [man, woman],
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};
