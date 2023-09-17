import {Meta} from "@storybook/react";
import MusicPlayerControl from "@/components/music_player/music_player_control";

const meta: Meta<typeof MusicPlayerControl> = {
  title: "Components/MusicPlayerControl",
  component: MusicPlayerControl,
};

export default meta;
type Story = typeof meta;

export const Playing: Story = {
  args: {
    color: "bg-blue-500",
    onToggle: () => { },
    playing: true,
  },
};

export const Paused: Story = {
  args: {
    color: "bg-blue-500",
    onToggle: () => { },
    playing: false,
  },
};

export const Desktop: Story = {
  args: {
    color: "bg-blue-500",
    onToggle: () => { },
    playing: true,
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
  decorators: [
    function(Storys) {
      return (
        <div className="relative w-full h-[100dvh]">
          <div className="w-[500px] bg-red-500 h-full absolute right-0 top-0" />
          <Storys />
        </div>
      );
    },
  ],
};
