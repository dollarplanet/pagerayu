import {Meta, StoryObj} from "@storybook/react";
import AudioCaution from "@/components/audio_caution/audio_caution";

const meta: Meta<typeof AudioCaution> = {
  title: "AudioCaution",
  component: AudioCaution,
  parameters: {
    backgrounds: {
      default: "dark",
      values: [
        {name: "dark", value: "#333", default: true},
      ],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
