"use client";

import {ReactNode} from "react";

type Props = {
  children: ReactNode;
};

export function FloatingActionButton(props: Props) {
  return (
    <div className="fixed z-30 bottom-4 right-4">
      {props.children}
    </div>
  );
}