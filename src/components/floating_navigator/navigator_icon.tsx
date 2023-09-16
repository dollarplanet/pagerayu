import Link from "next/link";
import {ReactNode} from "react";

type IconProps = {
  children: ReactNode,
  href: string,
  selected?: boolean,
  color: string,
};

export default function NavigatorIcon(props: IconProps) {
  return (
    <Link scroll={true} href={props.href} >
      <div className={"md:-rotate-90 p-3 text-white max-w-min text-2xl rounded-full " + props.color + (props.selected ? "" : "/0")}>
        {props.children}
      </div>
    </Link>
  );
}
