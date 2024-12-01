import Image from "next/image";
import {ComponentProps} from "react";

export function Avatar(props: ComponentProps<typeof Image> & {source?: string | null}) {
  return (
    <Image {...props} src={props.source ?? props.src} width={0} height={0} className={"inline-block !w-12 rounded-full ring-2 ring-white " + props.className}/>
  );
}