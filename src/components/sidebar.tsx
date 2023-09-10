import {useClaims} from "@/auths/claims_hook";
import SidebarItem from "@/components/sidebar_item";
import {BiBookBookmark, BiBadgeCheck, BiGame} from "react-icons/bi";

type Props = {
  className?: string,
  itemOnClick?: () => void,
}

export default function Sidebar(props: Props) {
  const claims = useClaims();
  const content = [];

  if (claims?.seller) {
    content.push(
      <SidebarItem key="undangan" onClick={props.itemOnClick} href="/invitation" icon={<BiBookBookmark size={22} />}>Undangan</SidebarItem>,
    );
  }

  if (claims?.admin) {
    content.push(
      <SidebarItem key="admin" onClick={props.itemOnClick} href="/admin" icon={<BiBadgeCheck size={22} />} >Admin</SidebarItem>,
    );
  }

  if (claims?.owner) {
    content.push(
      <SidebarItem key="owner" onClick={props.itemOnClick} href="/owner" icon={<BiGame size={22} />} >Owner</SidebarItem>,
    );
  }

  if (content.length < 1) {
    return <></>;
  }

  return (
    <div className={props.className}>
      <div className="bg-teal-600 h-full p-4 w-80 text-teal-100">
        {content}
      </div>
    </div>
  );
}
