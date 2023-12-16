import Link from "next/link";
import {ReactNode} from "react";

type Props = {
  href: string,
  icon: JSX.Element,
  children: ReactNode,
  onClick: (() => void) | undefined,
}

export default function SidebarItem(props: Props) {
  return (
    <Link href={props.href} onClick={props.onClick} className="hover:bg-neutral-focus/30 py-2 px-4 rounded-md font-semibold flex flex-row items-center">
      <div>
        {props.icon}
      </div>
      <h1 className="grow ml-2 text-xl md:text-lg">{props.children}</h1>
    </Link>
  );
}
