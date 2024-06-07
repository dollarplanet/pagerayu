import {ComponentProps} from "react";

export default function(props: {label?: string, outClass?: string} & ComponentProps<'input'>) {
  const {label, outClass ,...inputProps} = props;

  return (
    <div className={outClass}>
      {label && <label htmlFor="price" className="block text-sm font-medium leading-6 text-gray-900">{label}</label>}
      <div className="relative rounded shadow-sm">
        <input {...(inputProps)} className={`block w-full rounded border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6 ${inputProps.className}`} />
      </div>
    </div>
  );
}