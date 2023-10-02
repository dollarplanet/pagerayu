"use client";

import Sidebar from "@/components/sidebar/sidebar";
import HeaderBar from "@/components/header_bar/header_bar";
import {useToggle} from "@/helpers/toggle_hook";

type Props = {
  children: any;
}

export default function ManagementLayout(props: Props): JSX.Element {
  const sidebarState = useToggle();

  return (
    <section>
      <section className="fixed z-30 block md:hidden">
        <HeaderBar menuOnClick={sidebarState.toggle} />
        {sidebarState.active && <Sidebar itemOnClick={sidebarState.toggle} showed={sidebarState.active} />}
      </section>
      <section className="flex flex-row">
        <Sidebar isDesktop={true} showed={true} />
        <main className="grow w-full md:h-screen overflow-y-scroll p-4 pt-20 md:pt-4">
          {props.children}
        </main>
      </section>
    </section>
  );
}
