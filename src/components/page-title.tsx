import {ComponentProps} from "react";

export default function(props: ComponentProps<'p'>) {
  return (
    <h1 {...props} className={`text-3xl font-bold mb-4 ${props.className}`}/>
  );
}