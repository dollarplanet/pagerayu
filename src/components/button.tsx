import {ComponentProps} from "react";

export default function Button(props: ComponentProps<'button'>) {
  return (
    <button {...props} className={`text-center px-4 rounded-md bg-teal-600 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-teal-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${props.className}`} />
  );
}