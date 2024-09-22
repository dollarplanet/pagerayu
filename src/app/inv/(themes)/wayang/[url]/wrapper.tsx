import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";
import awan1 from "./assets/awan1.svg";
import awan2 from "./assets/awan2.svg";
import awan3 from "./assets/awan3.svg";
import awan4 from "./assets/awan4.svg";
import wayang from "./assets/wayang.svg";
import rumah from "./assets/rumah.svg";

type Props = {
  children: React.ReactNode;
}

export default function(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      <div className="relative flex flex-col items-center justify-center h-full w-full">

        {props.children}
        <div className="absolute top-0 right-0 w-full opacity-20">
          <Image onDragStart={e => e.preventDefault()} className="animate-slideInTop w-full" alt="decoration" width={0} height={0} src={awan4} />
        </div>
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom1 bottom-0 right-0 w-full" alt="decoration" width={0} height={0} src={awan3} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom3 bottom-16 right-0 w-[40%]" alt="decoration" width={0} height={0} src={wayang} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom3 bottom-10 left-0 w-[35%]" alt="decoration" width={0} height={0} src={rumah} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom2 -bottom-1 right-0 w-full" alt="decoration" width={0} height={0} src={awan2} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom -bottom-5 right-0 w-full" alt="decoration" width={0} height={0} src={awan1} />
      </div>
    </div>
  );
}