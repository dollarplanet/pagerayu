import {ReactNode} from "react";

export type GreetingCardProps = {
  children: ReactNode,
  decorator?: string,
  onRight?: boolean,
}

export type GreetingCardContract = (props:GreetingCardProps) => JSX.Element;
