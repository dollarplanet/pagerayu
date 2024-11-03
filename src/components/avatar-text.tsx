import {ComponentProps} from "react";

export function AvatarText(props: ComponentProps<'div'>) {
  return (
    <div {...props} className={`flex items-center justify-center text-center h-12 w-12 rounded-full ring-2 ring-white bg-gray-200 ${props.className}`} />
  );
}