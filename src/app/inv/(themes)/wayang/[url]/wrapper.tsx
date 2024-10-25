import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";

const rumah = "/themes/wayang/rumah.png";
const wayang = "/themes/wayang/wayang.png";
const awan1 = "/themes/wayang/awan1.png";
const awan2 = "/themes/wayang/awan2.png";
const awan3 = "/themes/wayang/awan3.png";
const awan4 = "/themes/wayang/awan4.png";

type Props = {
  children: React.ReactNode;
}

export function Wrapper(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      <div className="relative flex flex-col items-center justify-center h-full w-full">
        {props.children}
        <div className="absolute animate-leftRight2 top-0 right-0 w-full opacity-20">
          <div className="animate-upDown3 w-full">
            <Image priority onDragStart={e => e.preventDefault()} className="animate-slideInTop w-full" alt="decoration" width={0} height={0} src={awan4} />
          </div>
        </div>
        <div className="absolute animate-slideInBottom1 bottom-0 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="animate-upDown1 w-full" alt="decoration" width={0} height={0} src={awan3} />
        </div>
        <div className="absolute animate-slideInBottom3 bottom-16 right-0 w-[40%]">
          <Image priority onDragStart={e => e.preventDefault()} className="animate-leftRight2 w-full" alt="decoration" width={0} height={0} src={wayang} />
        </div>
        <div className="absolute animate-slideInBottom3 bottom-4 left-0 w-[35%]">
          <div className="w-full animate-upDown4">
            <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-leftRight3" alt="decoration" width={0} height={0} src={rumah} />
          </div>
        </div>
        <div className="absolute animate-slideInBottom2 -bottom-1 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-upDown4" alt="decoration" width={0} height={0} src={awan2} />
        </div>
        <div className="absolute animate-slideInBottom -bottom-5 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-upDown3" alt="decoration" width={0} height={0} src={awan1} />
        </div>
      </div>
    </div>
  );
}