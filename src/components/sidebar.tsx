import {SidebarMenu} from "@/components/sidebar-menu";
import {
  BiBookHeart,
  BiBookOpen,
  BiCart,
  BiCheese,
  BiCog,
  BiFlag,
  BiShieldQuarter,
  BiTransfer,
  BiTrash,
} from "react-icons/bi";
import {Pagerayu} from "@/components/pagerayu";
import Link from "next/link";
import {HorizontalLine} from "@/components/line";
import {getBadge} from "@/app/in/get-badge-action";
import {GetUserDataAction} from "@/app/in/get-user-data-action";
import Avatar from "./avatar";

type Props = {
  onClose?: () => void,
  user: GetUserDataAction,
  badges: Awaited<ReturnType<typeof getBadge>>,
};

export function Sidebar(props: Props) {

  if(!props.user.role) {
    return null;
  }

  return (
    <div className="flex flex-col overflow-x-clip h-full w-full md:w-64">

      <div className="p-4 hidden md:block">
        <Pagerayu />
      </div>

      <HorizontalLine className="hidden md:block" />

      <div className="flex flex-col p-0 md:p-4 pt-4 gap-0 h-full items-start flex-1overflow-y-auto md:overflow-y-scroll">

        <SidebarMenu onClick={props.onClose} icon={BiBookHeart} path="/in/invitation" role={props.user.role} >
          Undangan
        </SidebarMenu>

        <Link prefetch={false} href="/katalog" style={{width: "100%"}}>
          <div onClick={props.onClose} className="flex p-3 items-center font-semibold text-gray-600 w-full hover:bg-gray-100 gap-2">
            <BiBookOpen size="18px" />
            <span>
              Katalog
            </span>
          </div>
        </Link>

        <SidebarMenu badge={props.badges?.unpaid} onClick={props.onClose} icon={BiCart} path="/in/checkout" role={props.user.role} >
          Checkout
        </SidebarMenu>

        <SidebarMenu badge={props.badges?.invoice} onClick={props.onClose} icon={BiTransfer} path="/in/transaction" role={props.user.role} >
          Transaksi
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiFlag} path="/in/report" role={props.user.role} >
          Pengaduan
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiTrash} path="/in/trash" role={props.user.role} >
          Tempat Sampah
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiShieldQuarter} path="/in/admin" role={props.user.role} >
          Admin
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiCheese} path="/in/owner" role={props.user.role} >
          Owner
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiCog} path="/in/setting" role={props.user.role} >
          Pengaturan
        </SidebarMenu>

      </div>

      <HorizontalLine />

      {props.user && <Link prefetch={false}
        href="/in/profil">
        <div className="flex flex-col gap-0 m-6 items-center text-center">
          {props.user.image && <Avatar alt="avatar" src={props.user.image} />}
          <p className="text-sm font-bold">{props.user.name}</p>
          <p className="text-xs font-bold">{props.user.email}</p>
          <p className="text-xs">{props.user.address ?? "Alamat tidak tersedia"}</p>
        </div>
      </Link>}

    </div>
  );
}
