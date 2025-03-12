import React from "react";
import { BiSolidHelpCircle } from "react-icons/bi";

type Props = {
  children: React.ReactNode,
}

export function HelperBox(props: Props) {
  return (
    <div className="relative text-gray-600 rounded bg-gray-100 text-xs border-gray-200 border p-2">
      <BiSolidHelpCircle className="text-gray-600 absolute -top-2 -left-2 text-lg animate-heartbeat" />
      <p>{props.children}</p>
    </div>
  );
}