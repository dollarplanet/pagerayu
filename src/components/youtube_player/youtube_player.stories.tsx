import {Meta} from "@storybook/react";
import YoutubePlayer from "@/components/youtube_player/youtube_player";

const meta: Meta<typeof YoutubePlayer> = {
  title: "Components/YoutubePlayer",
  component: YoutubePlayer,
};

export default meta;
type Story = typeof meta;

export const Normal: Story = {
  args: {
    url: "https://www.youtube.com/watch?v=fKRtnMYMW08",
  },
};

export const UrlError: Story = {
  args: {
    url: "https://www.youtube.com/wa",
  },
};
