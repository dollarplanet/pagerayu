import {Meta} from "@storybook/react";
import InputAutoComplete from "@/components/input_autocomplete/input_autocomplete";

const meta: Meta<typeof InputAutoComplete<string>> = {
  title: "Components/InputAutoComplete",
  component: InputAutoComplete<string>,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    onSelect: () => {},
    options: [
      {
        title: "Red Roses",
        value: "red_roses",
      },
      {
        title: "White Lion",
        value: "white_lion",
      },
      {
        title: "Elegant Blue",
        value: "elegant_blue",
      },
      {
        title: "Luxury Moment",
        value: "luxury_moment",
      },
    ],
  },
};
