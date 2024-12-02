"use client";

import {usePathname, useSearchParams} from "next/navigation";

type Props = {
  children: any,
  modal: any,
  profile: any,
}

export default function Layout(props: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams(); 

  return (
    <>
     {props.children}
     {pathname.slice(0, pathname.length - 1).includes("invitation") && props.modal}
     {searchParams.get("profile") && props.profile}
    </>
  );
}