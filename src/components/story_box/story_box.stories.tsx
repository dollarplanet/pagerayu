import {Meta} from "@storybook/react";
import StoryBox from "@/components/story_box/story_box";
import {StoryData} from "@/models/story_data";
import {StoryStore} from "@/states/story_state";

const meta: Meta<typeof StoryBox> = {
  title: "Components/StoryBox",
  component: StoryBox,
};

export default meta;
type Story = typeof meta;

const storyDataLong: StoryData = {
  deskripsi: {
    value: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  judul: {
    value: "Lorem Ipsum",
  },
  foto: {
    value: "./dana.png",
  },
};

const callbacks: StoryStore = {
  hide: () => { },
  setState: () => { },
  show: () => { },
};

const storyDataImageError: StoryData = {
  ...storyDataLong,
  foto: {
    value: "./dna.png",
  },
};

const storyDataShort: StoryData = {
  ...storyDataLong,
  deskripsi: {
    value: "Lorem ipsum dolor.",
  },
};

export const ShortText: Story = {
  args: {
    storyData: storyDataShort,
    useStoryData: () => callbacks,
  },
};

export const VeryLongText: Story = {
  args: {
    storyData: storyDataLong,
    useStoryData: () => callbacks,
  },
};

export const ImageError: Story = {
  args: {
    storyData: storyDataImageError,
    useStoryData: () => callbacks,
  },
};
