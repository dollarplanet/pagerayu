"use client";

import {accessLibrary} from "@/helpers/utils";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import {IconType} from "react-icons";
import {Badge} from "./badge";
import { roleEnum } from "@prisma/client";

type Props = {
  icon: IconType,
  children: string,
  onClick?: () => void,
  path: string,
  role?: roleEnum,
  badge?: number,
};

export function SidebarMenu(props: Props) {
  const pathname = usePathname();
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    setSelected(pathname === props.path);
  }, [pathname]);

  const access = accessLibrary.get(props.path);
  const notPermitted = props.role && !access?.includes(props.role);

  if(notPermitted) return null;

  return (
    <div onClick={props.onClick} className="relative w-full">
      <Badge className={`${(props.badge && (props.badge > 0)) ? "absolute" : "hidden"} h-4 top-0 left-0 bg-red-600 text-white absolute px-1 py-0`}>
        {props.badge}
      </Badge>
      <Link prefetch={true} href={props.path} style={{width: "100%"}}>
        <div className={`flex p-3 items-center ${selected ? "font-bold" : "font-semibold"} ${selected ? "text-teal-600" : "text-gray-600"} w-full hover:bg-gray-100 gap-2`}>
          <props.icon size="18px" />
          <div>{props.children}</div>
        </div>
      </Link>
    </div>
  );
}
