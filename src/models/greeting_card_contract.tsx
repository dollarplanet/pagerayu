import {ReactNode} from "react";

export type GreetingCardProps = {
  children: ReactNode,
  data: any,
  onRight?: boolean,
}

export type GreetingCardContract = (props:GreetingCardProps) => JSX.Element;
