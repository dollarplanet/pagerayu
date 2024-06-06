import {ComponentProps} from "react";

export function Input(props: {label?: string, outClass?: string} & ComponentProps<'input'>) {
  return (
    <div className={props.outClass}>
      {props.label && <label htmlFor="price" className="block text-sm font-medium leading-6 text-gray-900">{props.label}</label>}
      <div className="relative rounded-md shadow-sm">
        <input {...(props)} className={`block w-full rounded-md border-0 py-1.5 px-2 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6 ${props.className}`} />
      </div>
    </div>
  );
}