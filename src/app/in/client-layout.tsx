"use client";
import {Sidebar} from "@/components/sidebar";
import {Pagerayu} from "@/components/pagerayu";
import { BiCart, BiCategory, BiExitFullscreen } from "react-icons/bi";
import {VerticalLine} from "@/components/line";
import {SessionProvider} from "next-auth/react";
import useBadges from "./use-badges";
import {GetUserDataAction} from "./get-user-data-action";
import Link from "next/link";
import {usePathname} from "next/navigation";
import IconButton from "@/components/icon-button";
import Badge from "@/components/badge";
import {useState} from "react";

type Props = {
  children: any,
  userData: GetUserDataAction,
}

export function ManagementClientLayout({children, userData}: Props) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const badges = useBadges();
  const pathname = usePathname();

  return (
    <SessionProvider>
      <div className="overflow-clip h-screen w-full flex flex-1">
        {/* Sidebar */}
        <div className="hidden md:block">
          <Sidebar badges={badges} user={userData} />
        </div>
        <VerticalLine />
        {/* Body */}
        <div className="w-full flex flex-col">
          <div className="flex z-20 bg-white fixed md:hidden items-center justify-between px-4 py-1 shadow-md w-full">
            <Pagerayu />
            <div className="flex gap-2">
              <div className={`relative ${pathname === '/in/checkout' ? 'hidden' : 'block'}`}>
                <Link href='/in/checkout'>
                  <IconButton><BiCart size="1.5rem" /></IconButton>
                </Link>
                {(badges.unpaid > 0) && <Badge className="top-0 right-0 bg-red-600 text-white absolute px-1 py-0">
                  {badges.all}
                </Badge>}
              </div>

              <div className="relative">
                <IconButton onClick={() => setDrawerOpen(true)}><BiCategory size="1.5rem" /></IconButton>
                {(badges.all > 0) && <Badge className="top-0 right-0 bg-red-600 text-white absolute px-1 py-0">
                  {badges.all}
                </Badge>}
              </div>

            </div>
          </div>

          <div className={`md:hidden transition-all delay-300 duration-0 w-full h-screen z-30 fixed ${drawerOpen ? 'right-0' : '-right-full'}`}>
            <div onClick={() => setDrawerOpen(false)} className={`transition-all ease-in-out duration-1000 bg-gray-600 w-full h-screen ${drawerOpen ? 'opacity-50' : 'opacity-0'}`} />
          </div>
          <div className={`md:hidden transition-all ease-in-out duration-300 w-full max-w-72 fixed ${drawerOpen ? 'right-0' : '-right-full'} overflow-x-hidden h-screen top-0 bg-white z-40 p-4`}>
            <div className="relative">
              <IconButton onClick={() => setDrawerOpen(false)} className={`transition-all ease-in-out duration-300 fixed ${drawerOpen ? 'right-4' : '-right-full'} top-1`}><BiExitFullscreen /></IconButton>
              <Sidebar badges={badges} onClose={() => setDrawerOpen(false)} user={userData} isMobile />
            </div>
          </div>
          <div className="overflow-y-scroll px-4 py-16 md:py-8 h-full w-full flex-1">
            {children}
          </div>
        </div>
      </div>
    </SessionProvider>
  );
}
