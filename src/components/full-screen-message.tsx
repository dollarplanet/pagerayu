"use client";

import {ReactNode} from "react";
import {BiError} from "react-icons/bi";
import {Spinner} from "./spinner";

type Props = {
  children?: ReactNode,
  messageType: "loading" | "warning" | "invitation",
  className?: string,
};

export function FullScreenMessage(props: Props) {
  let icon = <Spinner />;

  if(props.messageType === "warning") {
    icon = <BiError size={30} />;
  }

  return (
    <div className="h-full flex justify-center items-center">
      <div className="p-4 shadow rounded flex gap-2">
        {icon}
        <p>{props.children}</p>
      </div>
    </div>
  );
}
