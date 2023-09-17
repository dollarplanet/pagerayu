import {Meta} from "@storybook/react";
import Sidebar from "@/components/sidebar/sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "Components/Sidebar",
  component: Sidebar,
};

export default meta;
type Story = typeof meta;

export const Undefined: Story = {
  args: {
    showed: true,
    useClaims: () => undefined,
    itemOnClick: () => { },
  },
};

export const NotAuthorize: Story = {
  args: {
    showed: true,
    useClaims: () => ({}),
    itemOnClick: () => { },
  },
};

export const Hidden: Story = {
  args: {
    showed: false,
    useClaims: () => ({seller: true}),
    itemOnClick: () => { },
  },
};

export const Seller: Story = {
  args: {
    showed: true,
    useClaims: () => ({seller: true}),
    itemOnClick: () => { },
  },
};

export const Admin: Story = {
  args: {
    showed: true,
    useClaims: () => ({admin: true}),
    itemOnClick: () => { },
  },
};

export const Owner: Story = {
  args: {
    showed: true,
    useClaims: () => ({owner: true}),
    itemOnClick: () => { },
  },
};

export const All: Story = {
  args: {
    showed: true,
    useClaims: () => ({owner: true, seller: true, admin: true}),
    itemOnClick: () => { },
  },
};

export const AllDesktop: Story = {
  args: {
    showed: true,
    useClaims: () => ({owner: true, seller: true, admin: true}),
    itemOnClick: () => { },
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};
