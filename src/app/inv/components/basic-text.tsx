import {ComponentProps} from "react";

export function BasicText(props: ComponentProps<'p'>) {
  return <p {...props} className={`relative ${props.className}`}/>;
}