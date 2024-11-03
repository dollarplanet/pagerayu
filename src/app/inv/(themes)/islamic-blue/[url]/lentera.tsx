import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";

const lentera = "/themes/islamic-blue/lentera.png";

type Props = {
  children: React.ReactNode;
}

export function Lentera(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-white">
      <div className="relative flex flex-col items-center justify-center h-full w-full bg-[radial-gradient(#43aade,#2a8cbd,#0d63d4)]">
        {props.children}
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop top-0 -right-0 w-10%" alt="decoration" width={0} height={0} src={lentera} />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop2 top-0 right-0 w-20%" alt="decoration" width={0} height={0} src={lentera} />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop3 -top-28 left-0 w-30%" alt="decoration" width={0} height={0} src={lentera} />
      </div>
    </div>
  );
}