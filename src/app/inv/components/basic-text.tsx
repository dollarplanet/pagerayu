import {ComponentProps} from "react";

export default function(props: ComponentProps<'p'>) {
  return <p {...props} className={`relative ${props.className}`}/>;
}