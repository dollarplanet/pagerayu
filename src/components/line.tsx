import {ComponentProps} from "react";

export function VerticalLine(props: ComponentProps<'div'>) {
  return <div {...props} className={"w-[1px] h-full bg-gray-100 " + props.className} />;
}

export function HorizontalLine(props: ComponentProps<'div'>) {
  return <div {...props} className={"h-[1px] w-full bg-gray-100 " + props.className} />;
}