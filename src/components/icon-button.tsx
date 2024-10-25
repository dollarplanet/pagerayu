import {ComponentProps} from "react";

export function IconButton(props: ComponentProps<'button'>) {
  return (
    <button {...props} className={`text-center h-9 items-center justify-center min-h-8 px-2 rounded text-xl font-semibold ${props.className}`} />
  );
}