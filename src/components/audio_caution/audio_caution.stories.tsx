import {Meta, StoryObj} from "@storybook/react";
import AudioCaution from "@/components/audio_caution/audio_caution";

const meta: Meta<typeof AudioCaution> = {
  title: "Components/AudioCaution",
  component: AudioCaution,
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
