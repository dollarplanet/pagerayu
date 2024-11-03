import {ComponentProps} from "react";

export function PageTitle(props: ComponentProps<'p'>) {
  return (
    <h1 {...props} className={`text-3xl font-bold mb-4 ${props.className}`}/>
  );
}