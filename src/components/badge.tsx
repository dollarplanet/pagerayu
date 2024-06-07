import {ComponentProps} from "react";

export default function(props: ComponentProps<'span'>) {

  return (
    <span {...props} className={`inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10  ${props.className}`} />
  );
}