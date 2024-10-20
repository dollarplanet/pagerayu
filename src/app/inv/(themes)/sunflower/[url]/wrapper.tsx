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
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-gradient-to-b from-[#FFE67C] to-[#FFF1B8]">
      <div className="relative flex flex-col items-center justify-center h-full w-full text-yellow-950">
        <div className="absolute top-0 right-0 w-40% p-20% bg-white/40 rounded-full blur-2xl" />
        <div className="absolute bottom-30% left-0 w-20% p-10% bg-white/40 rounded-full blur" />
        <div className="absolute bottom-10% right-0 w-20% p-10% bg-white/40 rounded-full blur-sm" />
        <div className="absolute top-10% left-10 w-10% p-5% bg-white/50 rounded-full blur-sm" />

        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-50% right-0 w-20%" alt="decoration" width={0} height={0} src="/themes/sunflower/sunflo4.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 -top-10 -left-10 w-32" alt="decoration" width={0} height={0} src="/themes/sunflower/sunflo4.png" />

        {props.children}


        {!props.noFlower && <div className="absolute animate-slideInBottom -bottom-8 md:-bottom-16 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-upDown3" alt="decoration" width={0} height={0} src="/themes/sunflower/sunflo1.png" />
        </div>}

        <div className="absolute animate-slideInLeft2 -top-10 -right-16 w-30%">
          <div className="w-full animate-shakeRotate">
            <Image priority onDragStart={e => e.preventDefault()} className="w-full origin-bottom-right -rotate-45" alt="decoration" width={0} height={0} src="/themes/sunflower/sunflo2.png" />
          </div>
        </div>

        {props.noFlower && <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm scale-x-flip -bottom-10% left-0 w-50%" alt="decoration" width={0} height={0} src="/themes/sunflower/sunflo4.png" />}
      </div>
    </div>
  );
}