"use client";
import {Sidebar} from "@/components/sidebar";
import {Pagerayu} from "@/components/pagerayu";
import {BiCart, BiCategory, BiSolidChevronRight} from "react-icons/bi";
import {VerticalLine} from "@/components/line";
import {SessionProvider} from "next-auth/react";
import useBadges from "./use-badges";
import {GetUserDataAction} from "./get-user-data-action";
import Link from "next/link";
import {usePathname} from "next/navigation";
import IconButton from "@/components/icon-button";
import Badge from "@/components/badge";
import {useEffect, useState} from "react";
import Image from "next/image";

type Props = {
  children: any,
  userData: GetUserDataAction,
}

export function ManagementClientLayout({children, userData}: Props) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const badges = useBadges();
  const pathname = usePathname();
  const [title, setTitle] = useState('Pagerayu');

  useEffect(() => {
    if(pathname.includes('/checkout')) {
      setTitle('Checkout');
    } else if(pathname.includes('/invitation')) {
      setTitle('Undangan Anda');
    } else if(pathname.includes('/comment')) {
      setTitle('Komentar');
    } else if(pathname.includes('/create')) {
      setTitle('Buat Undangan');
    } else if(pathname.includes('/transaction')) {
      setTitle('Transaksi');
    } else if(pathname.includes('/trash')) {
      setTitle('Tempat Sampah');
    }
  }, [pathname]);

  return (
    <SessionProvider>
      <div className="overflow-clip h-screen w-full flex flex-1">
        {/* Sidebar */}
        <div className="hidden md:block">
          <Sidebar title={title} badges={badges} user={userData} />
        </div>
        <VerticalLine />
        {/* Body */}
        <div className="w-full flex flex-col">
          <div className="flex max-h-12 z-[60] bg-white fixed md:hidden items-center justify-between px-4 py-1 shadow-md w-full">
            <Pagerayu title={title} />
            <div className="flex gap-2">
              <div className={`relative ${pathname === '/checkout' ? 'hidden' : 'block'}`}>
                <Link onClick={() => setDrawerOpen(false)} href='/checkout'>
                  <IconButton><BiCart size="1.5rem" /></IconButton>
                </Link>
                {(badges.unpaid > 0) && <Badge className="top-0 right-0 bg-red-600 text-white absolute h-4">
                  {badges.all}
                </Badge>}
              </div>

              <div className="relative">
                <IconButton onClick={() => setDrawerOpen(prev => !prev)}><BiCategory size="1.5rem" /></IconButton>
                {(badges.all > 0) && <Badge className="top-0 right-0 bg-red-600 text-white absolute h-4">
                  {badges.all}
                </Badge>}
              </div>
            </div>
          </div>

          <div className={`md:hidden transition-all delay-300 duration-0 w-full h-screen z-30 fixed ${drawerOpen ? 'right-0' : '-right-full'}`}>
            <div onClick={() => setDrawerOpen(false)} className={`transition-all ease-in-out duration-1000 bg-gray-600 w-full h-screen ${drawerOpen ? 'opacity-50' : 'opacity-0'}`} />
          </div>
          <div className={`md:hidden transition-all ease-in-out duration-300 w-full max-w-72 fixed ${drawerOpen ? 'right-0' : '-right-full'} overflow-x-hidden h-screen top-0 bg-white z-40 p-4 pt-8`}>
            <Sidebar title={title} badges={badges} onClose={() => setDrawerOpen(false)} user={userData} />
          </div>
          <div className="overflow-y-auto overflow-x-clip h-full w-full flex-1 pt-12 md:pt-0">
            <div className="p-4 md:flex gap-2 items-center hidden text-gray-700">
              <Image
                className="w-4 h-4 mt-1"
                alt="logo"
                width={20}
                height={20}
                src="/logo-b.png" />
              <span>pagerayu</span>
              {pathname.split('/').slice(1).map((path, index) => {
                return (
                  <div key={index} className="flex gap-2 items-center">
                    <BiSolidChevronRight className="mt-0.5" />
                    <span>{path}</span>
                  </div>
                );
              })}
            </div>

            <div className="w-full shadow-md font-medium text-sm sticky top-0 z-20">
              {(pathname != "/checkout") && userData.voucherActive && <Link href="/checkout?voucher=on" className="px-4 py-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-orange-500 flex gap-2">
                <p className="line-clamp-1">Anda memiliki voucher gratis 1 undangan</p>
                <div className="animate__animated animate__tada animate__slow animate__infinite">🎉</div>
              </Link>}
              {userData.eventActive?.challengeRemain && <div className="px-4 py-1 bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 flex gap-2">
                <p className="line-clamp-1">Beli {userData.eventActive?.challengeRemain} undangan lagi untuk mendapatkan voucher gratis</p>
                <div className="animate__animated animate__tada animate__slow animate__infinite">👏</div>
              </div>}
            </div>

            {children}
          </div>
        </div>
      </div>
    </SessionProvider>
  );
}
