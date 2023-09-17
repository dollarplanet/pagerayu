import {Meta} from "@storybook/react";
import {GreetingInput} from "@/components/greeting_input/greeting_input";
import {CardWrapper} from "@/invitations/luxury_moment/card_wrapper/card_wrapper";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const meta: Meta<typeof GreetingInput> = {
  title: "Components/GreetingInput",
  component: GreetingInput,
  decorators: [
    (Storys) => (
      <div className="py-16">
        <Storys />
        <ToastContainer />
      </div>
    ),
  ],
};

export default meta;
type Story = typeof meta;

export const Normal: Story = {
  args: {
    decorator: "/decor_2_luxmom.png",
    id: "dev",
    addGreeting: async () => true,
    Wrapper: CardWrapper,
    message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
  },
};

export const Failed: Story = {
  args: {
    decorator: "/decor_2_luxmom.png",
    id: "dev",
    addGreeting: async () => false,
    Wrapper: CardWrapper,
    message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
  },
};

