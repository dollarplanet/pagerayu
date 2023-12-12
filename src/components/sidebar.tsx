import SidebarItem from "@/components/sidebar_item";
import {useMetadata} from "@/helpers/auth_helper";
import {AuthError} from "@supabase/supabase-js";
import {BiBookBookmark, BiBadgeCheck, BiGame, BiTrash} from "react-icons/bi";

type Props = {
  itemOnClick?: () => void,
  showed: boolean,
  isDesktop?: boolean,
}

export default function Sidebar({itemOnClick, showed, isDesktop}: Props) {
  const metadata = useMetadata();

  if (metadata === undefined) {
    return <></>;
  }

  if (metadata instanceof AuthError) {
    return <></>;
  }

  const contents: any = {
    seller: [
      <SidebarItem key="undangan" onClick={itemOnClick} href="/invitation" icon={<BiBookBookmark size={22} />}>Undangan</SidebarItem>,
      <SidebarItem key="pulihkan" onClick={itemOnClick} href="/trash" icon={<BiTrash size={22} />}>Pulihkan</SidebarItem>,
    ],
    admin: [
      <SidebarItem key="admin" onClick={itemOnClick} href="/admin" icon={<BiBadgeCheck size={22} />} >Admin</SidebarItem>,
    ],
    owner: [
      <SidebarItem key="admin" onClick={itemOnClick} href="/admin" icon={<BiBadgeCheck size={22} />} >Admin</SidebarItem>,
      <SidebarItem key="owner" onClick={itemOnClick} href="/owner" icon={<BiGame size={22} />} >Owner</SidebarItem>,
    ],
  };

  if (!Object.keys(contents).includes(metadata.role)) {
    return <></>;
  }

  if (contents[metadata.role].length < 1) {
    return <></>;
  }

  return (
    <div className={isDesktop ? "hidden md:block" : ""} style={{visibility: showed ? "visible" : "hidden"}}>
      <div className="bg-neutral z-50 glass h-[100dvh] p-4 w-80 text-neutral-content">
        {contents[metadata.role]}
      </div>
    </div>
  );
}
