import {Meta} from "@storybook/react";
import StoryViewer from "@/components/story_viewer/story_viewer";
import {StoryStore} from "@/states/story_state";
import {Kisah} from "@/models/kisah";

const meta: Meta<typeof StoryViewer> = {
  title: "Components/StoryViewer",
  component: StoryViewer,
};

export default meta;
type Story = typeof meta;

const data: Kisah = {
  forms: {
    deskripsi: {
      value: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    judul: {
      value: "Lorem Ipsum",
    },
    foto: {
      value: "./dana.png",
    },
  },
};

const callbacks: StoryStore = {
  hide: () => { },
  setState: () => { },
  show: () => { },
};

const storyStoreLong: StoryStore = {
  showed: true,
  data: data,
  ...callbacks,
};

const storyStoreImageError: StoryStore = {
  showed: true,
  data: {
    forms: {
      ...data.forms,
      foto: {
        value: "./dna.png",
      },
    },
  },
  ...callbacks,
};

const storyStoreShort: StoryStore = {
  showed: true,
  data: {
    forms: {
      ...data.forms,
      deskripsi: {
        value: "Lorem ipsum dolor.",
      },
    },
  },
  ...callbacks,
};

export const ShortText: Story = {
  args: {
    useStoryData: () => storyStoreShort,
  },
};

export const VeryLongText: Story = {
  args: {
    useStoryData: () => storyStoreLong,
  },
};

export const DesktopLong: Story = {
  args: {
    useStoryData: () => storyStoreLong,
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};

export const DesktopShort: Story = {
  args: {
    useStoryData: () => storyStoreShort,
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};

export const DesktopImageError: Story = {
  args: {
    useStoryData: () => storyStoreImageError,
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};

export const ImageError: Story = {
  args: {
    useStoryData: () => storyStoreImageError,
  },
};
