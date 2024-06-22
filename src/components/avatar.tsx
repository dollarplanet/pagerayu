import Image from "next/image";
import {ComponentProps} from "react";

export default function(props: ComponentProps<typeof Image>) {
  return (
    <Image {...props} width={39} height={39} className={"inline-block h-12 w-12 rounded-full ring-2 ring-white " + props.className}/>
  );
}