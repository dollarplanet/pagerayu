import {useClaims} from "@/auths/claims_hook";
import SidebarItem from "@/components/sidebar_item";
import {BiBookBookmark, BiBadgeCheck, BiGame, BiTrash} from "react-icons/bi";

type Props = {
  itemOnClick?: () => void,
  showed: boolean,
  isDesktop?: boolean,
}

export default function Sidebar({itemOnClick, showed, isDesktop}: Props) {
  const claims = useClaims();
  const content = [];

  if (claims?.seller) {
    content.push(
      <SidebarItem key="undangan" onClick={itemOnClick} href="/invitation" icon={<BiBookBookmark size={22} />}>Undangan</SidebarItem>,
    );
    content.push(
      <SidebarItem key="pulihkan" onClick={itemOnClick} href="/trash" icon={<BiTrash size={22} />}>Pulihkan</SidebarItem>,
    );
  }

  if (claims?.admin) {
    content.push(
      <SidebarItem key="admin" onClick={itemOnClick} href="/admin" icon={<BiBadgeCheck size={22} />} >Admin</SidebarItem>,
    );
  }

  if (claims?.owner) {
    content.push(
      <SidebarItem key="owner" onClick={itemOnClick} href="/owner" icon={<BiGame size={22} />} >Owner</SidebarItem>,
    );
  }

  if (content.length < 1) {
    return <></>;
  }

  return (
    <div className={isDesktop ? "hidden md:block" : ""} style={{visibility: showed ? "visible" : "hidden"}}>
      <div className="bg-neutral z-50 glass h-[100dvh] p-4 w-80 text-neutral-content">
        {content}
      </div>
    </div>
  );
}
