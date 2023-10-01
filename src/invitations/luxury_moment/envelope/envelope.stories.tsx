import {Meta} from "@storybook/react";
import {Envelope} from "@/invitations/luxury_moment/envelope/envelope";
import {Bride} from "@/models/bride";

const meta: Meta<typeof Envelope> = {
  title: "Invitations/Luxury Moment/Envelope",
  component: Envelope,
};

export default meta;
type Story = typeof meta;

const man = new Bride();
if (man.forms.panggilan !== undefined) {
  man.forms.panggilan!.value = "Ardi";
}

const woman = new Bride();
if (woman.forms.panggilan !== undefined) {
  woman.forms.panggilan!.value = "Putri";
}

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
