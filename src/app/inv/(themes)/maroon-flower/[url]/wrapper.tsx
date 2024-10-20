import { PageIndexContext } from "@/app/inv/context/page-index-context";
import Image from "next/image";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
  noFlower?: boolean;
}

export default function (props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-gradient-to-b from-[#AF2944] to-[#49111C]">
      <div className="relative flex flex-col items-center justify-center h-full w-full text-white">
        <div className="absolute top-10% right-0 w-40% p-20% bg-red-300/40 rounded-full blur-2xl" />
        <div className="absolute bottom-30% left-0 w-20% p-10% bg-red-300/40 rounded-full blur-2xl" />

        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-50% right-40 w-8" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf1.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-30% left-32 w-12" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf3.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-10% right-10 w-12" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf2.png" />
        <Image priority onDragStart={e => e.preventDefault()} className={`absolute blur-sm opacity-70 ${props.noFlower ? "-bottom-8" : "top-0"} left-0 w-50%`} alt="decoration" width={0} height={0} src="/themes/maroon-flower/flower2.png" />

        {props.children}


        {!props.noFlower && <div className="absolute animate-slideInBottom -bottom-24 md:-bottom-32 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-upDown3" alt="decoration" width={0} height={0} src="/themes/maroon-flower/flower1.png" />
        </div>}
      </div>
    </div>
  );
}