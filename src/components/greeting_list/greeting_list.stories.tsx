import {Meta} from "@storybook/react";
import {GreetingList} from "@/components/greeting_list/greeting_list";
import {CardWrapper} from "@/invitations/luxury_moment/card_wrapper/card_wrapper";
import {Timestamp} from "firebase/firestore";

const meta: Meta<typeof GreetingList> = {
  title: "Components/GreetingList",
  component: GreetingList,
};

export default meta;
type Story = typeof meta;

export const Default: Story = {
  args: {
    decorator: "/decor_2_luxmom.png",
    id: "dev",
    useGreetingSnap: () => [
      {
        createDate: Timestamp.now(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
        writer: "Lina",
      },
      {
        createDate: Timestamp.now(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
        writer: "Lina",
      },
      {
        createDate: Timestamp.now(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
        writer: "Lina",
      },
    ],
    Wrapper: CardWrapper,
  },
};

