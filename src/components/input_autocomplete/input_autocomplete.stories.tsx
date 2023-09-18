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
        name: "Red Roses",
        value: "red_roses",
      },
      {
        name: "White Lion",
        value: "white_lion",
      },
      {
        name: "Elegant Blue",
        value: "elegant_blue",
      },
      {
        name: "Luxury Moment",
        value: "luxury_moment",
      },
    ],
  },
};
