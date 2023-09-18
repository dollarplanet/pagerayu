import {Meta} from "@storybook/react";
import {SectionTitle} from "@/invitations/luxury_moment/section_title/section_title";

const meta: Meta<typeof SectionTitle> = {
  title: "Invitations/Luxury Moment/SectionTitle",
  component: SectionTitle,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    children: "Lorem Ipsum",
  },
};
