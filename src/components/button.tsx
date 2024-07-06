import {ComponentProps} from "react";

export default function(props: ComponentProps<'button'>) {
  return (
    <button {...props} className={`disabled:bg-gray-400 text-center h-9 px-4 rounded bg-teal-600 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-teal-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${props.className}`} />
  );
}