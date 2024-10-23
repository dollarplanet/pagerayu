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
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-gradient-to-b from-[#808720] to-[#3D410B]">
      <div className="relative flex flex-col items-center justify-center h-full w-full text-white">
        <div className="absolute top-10% right-0 w-40% p-20% bg-white/25 rounded-full blur-2xl" />
        <div className="absolute bottom-30% left-40% w-20% p-10% bg-white/25 rounded-full blur-2xl" />

        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-10% left-8 w-24" alt="decoration" width={0} height={0} src="/themes/lily/lily4.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 bottom-40% right-0 w-24" alt="decoration" width={0} height={0} src="/themes/lily/lily5.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 -bottom-4 -left-10 w-50% scale-x-flip" alt="decoration" width={0} height={0} src="/themes/lily/lily2.png" />

        {props.children}


        {!props.noFlower && <div className="absolute animate-slideInBottom -bottom-12 md:-bottom-24 -right-8 w-80%">
          <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-upDown3" alt="decoration" width={0} height={0} src="/themes/lily/lily3.png" />
        </div>}
      </div>
    </div>
  );
}