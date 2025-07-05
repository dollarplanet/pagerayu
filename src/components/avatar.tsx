import Image from "next/image";
import { ComponentProps } from "react";

type Props = {
  title?: string
}

export function Avatar(props: ComponentProps<typeof Image> & Props) {

  if (props.title) {
    return (
      <div className="relative inline-block overflow-hidden rounded-full bg-blue-200 h-[1.5rem] w-[1.5rem]">
        <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold">
          {props.title[0].toUpperCase()}
        </span>
      </div>
    );
  }
  return (
    <Image {...props} width={0} height={0} className={"inline-block !w-12 rounded-full ring-2 ring-white " + props.className} />
  );
}