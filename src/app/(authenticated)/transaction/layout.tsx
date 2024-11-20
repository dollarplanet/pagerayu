"use client";

import {usePathname} from "next/navigation";

type Props = {
  children: any,
  modal: any,
}

export default function Layout(props: Props) {
  const pathname = usePathname();

  return (
    <>
     {props.children}
     {pathname.slice(0, pathname.length - 1).includes("transaction") && props.modal}
    </>
  );
}