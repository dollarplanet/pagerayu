"use client";

import { SidebarMenu } from "@/components/sidebar-menu";
import { BiBookHeart, BiBookOpen, BiCart, BiMeteor, BiTransfer, BiTrash } from "react-icons/bi";
import { Pagerayu } from "@/components/pagerayu";
import Link from "next/link";
import { HorizontalLine } from "@/components/line";
import { getBadge } from "@/app/(authenticated)/get-badge-action";
import { GetUserDataAction } from "@/app/(authenticated)/get-user-data-action";
import { Avatar } from "./avatar";
import { SkeletonRect } from "./skeleton-rect";
import { PiPencil } from "react-icons/pi";
import { usePathname } from "next/navigation";

type Props = {
  onClose?: () => void,
  user: GetUserDataAction,
  badges: Awaited<ReturnType<typeof getBadge>>,
};

export function Sidebar(props: Props) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col overflow-x-clip h-full w-full md:w-64">

      <div className="p-4 hidden md:block">
        <Pagerayu />
      </div>

      <HorizontalLine className="hidden md:block" />

      {(props.user === undefined) && <div className="flex flex-col p-0 md:p-4 pt-4 gap-4 h-full items-start flex-1overflow-y-auto md:overflow-y-scroll">
        <SkeletonRect className="h-8 mt-4" />
        <SkeletonRect className="h-8" />
        <SkeletonRect className="h-8" />
        <SkeletonRect className="h-8" />
        <SkeletonRect className="h-8" />
        <SkeletonRect className="h-8" />
      </div>}

      {(props.user !== undefined) && <div className="flex flex-col p-0 md:p-4 pt-4 gap-0 h-full items-start flex-1overflow-y-auto md:overflow-y-scroll">
        <SidebarMenu onClick={props.onClose} icon={BiBookHeart} path="/invitation" role={props.user.role} >
          Undangan
        </SidebarMenu>

        <Link prefetch={false} href="/katalog" style={{ width: "100%" }}>
          <div onClick={props.onClose} className="flex p-3 items-center font-semibold text-gray-600 w-full hover:bg-gray-100 gap-2">
            <BiBookOpen size="18px" />
            <span>
              Katalog
            </span>
          </div>
        </Link>

        <SidebarMenu badge={pathname !== "/checkout" ? props.badges?.unpaid : undefined} onClick={props.onClose} icon={BiCart} path="/checkout" role={props.user.role} >
          Keranjang
        </SidebarMenu>

        <SidebarMenu badge={pathname !== "/transaction" ? props.badges?.pending : undefined} onClick={props.onClose} icon={BiTransfer} path="/transaction" role={props.user.role} >
          Transaksi
        </SidebarMenu>

        {/* <SidebarMenu onClick={props.onClose} icon={BiFlag} path="/report" role={props.user.role} >
          Pengaduan
        </SidebarMenu> */}

        <SidebarMenu onClick={props.onClose} icon={BiTrash} path="/trash" role={props.user.role} >
          Tempat Sampah
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiMeteor} path="/seller" role={props.user.role} >
          Seller
        </SidebarMenu>

        {/* <SidebarMenu onClick={props.onClose} icon={BiShieldQuarter} path="/admin" role={props.user.role} >
          Admin
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiCheese} path="/owner" role={props.user.role} >
          Owner
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiCog} path="/setting" role={props.user.role} >
          Pengaturan
        </SidebarMenu> */}

      </div>}

      <HorizontalLine />

      {(props.user === undefined) && <div className="flex flex-col gap-0.5 m-6 items-center text-center">
        <SkeletonRect className="h-12 max-w-12 rounded-full" />
        <SkeletonRect className="h-4" />
        <SkeletonRect className="h-4" />
        <SkeletonRect className="h-4" />
        <SkeletonRect className="h-4" />
        <SkeletonRect className="h-4" />
      </div>}

      {(props.user !== undefined) && <div className="flex flex-col gap-0 m-6 items-center text-center">
        {(props.user.logo || props.user.image) && <Avatar alt="avatar" className="!w-12 !h-12" src={props.user.logo ? `${process.env.NEXT_PUBLIC_PHOTO_BASEURL}${props.user.logo}` : props.user.image!} />}
        <p className="text-sm font-bold">{props.user.name}</p>
        <p className="text-xs font-bold">{props.user.email}</p>
        {props.user.phoneNumber && <p className="text-xs">{`+62${props.user.phoneNumber}`}</p>}
        <p className="text-xs">{props.user.address}</p>
        {(props.user.role === "SELLER") && <div className="flex gap-2 mt-2">
          <Link onClick={props.onClose} prefetch={false} href="/invitation?profile=1" className="text-sm font-bold text-blue-500">Edit Profil</Link>
          <PiPencil color="#3b82f6" />
        </div>}
      </div>}

    </div>
  );
}
