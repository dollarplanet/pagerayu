import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";
import awan1 from "./assets/awan1.svg";
import awan2 from "./assets/awan2.svg";
import awan3 from "./assets/awan3.svg";
import awan4 from "./assets/awan4.svg";
import lentera from "./assets/lentera.svg";
import masjid from "./assets/masjid.svg";

type Props = {
  children: React.ReactNode;
}

export default function(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-[radial-gradient(#43aade,#2a8cbd,#0d63d4)]">
      <div className="relative flex flex-col items-center justify-center h-full w-full">
        {props.children}
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop top-0 -right-0 w-10%" alt="decoration" width={0} height={0} src={lentera} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop2 top-0 right-0 w-20%" alt="decoration" width={0} height={0} src={lentera} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop3 -top-28 left-0 w-30%" alt="decoration" width={0} height={0} src={lentera} />        
        <div className="absolute animate-slideInBottom2 -bottom-0 right-0 w-40%">
          <Image onDragStart={e => e.preventDefault()} className="w-full animate-upDown2" alt="decoration" width={0} height={0} src={awan2} />
        </div>
        <div className="absolute animate-slideInBottom2 -bottom-0 left-0 w-40%">
          <Image onDragStart={e => e.preventDefault()} className="w-full animate-upDown5" alt="decoration" width={0} height={0} src={awan4} />
        </div>
        <div className="flex justify-center absolute animate-slideInBottom4 -bottom-8 right-0 w-full">
          <Image onDragStart={e => e.preventDefault()} className="w-60%" alt="decoration" width={0} height={0} src={masjid} />
        </div>
        <div className="absolute animate-slideInBottom -bottom-8 right-0 w-40%">
          <Image onDragStart={e => e.preventDefault()} className="w-full animate-upDown3" alt="decoration" width={0} height={0} src={awan1} />
        </div>
        <div className="absolute animate-slideInBottom -bottom-8 left-0 w-40%">
          <Image onDragStart={e => e.preventDefault()} className="w-full animate-upDown4" alt="decoration" width={0} height={0} src={awan3} />
        </div>
      </div>
    </div>
  );
}