import {ComponentProps} from "react";

export default function(props: ComponentProps<'p'>) {
  return (
    <p {...props} className={`text-3xl font-bold mb-4 ${props.className}`}/>
  );
}