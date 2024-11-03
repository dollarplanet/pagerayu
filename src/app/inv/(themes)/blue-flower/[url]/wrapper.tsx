import { PageIndexContext } from "@/app/inv/context/page-index-context";
import Image from "next/image";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
  noFlower?: boolean;
}

export function Wrapper(props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-gradient-to-b from-[#ADC2FD] to-[#334ACE]">
      <div className="relative flex flex-col items-center justify-center h-full w-full text-white">
        <div className="absolute top-10% right-0 w-40% p-20% bg-white/25 rounded-full blur-2xl" />
        <div className="absolute bottom-30% left-40% w-20% p-10% bg-white/25 rounded-full blur-2xl" />

        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-leftRight3 blur-sm opacity-70 top-10% right-16 w-16" alt="decoration" width={0} height={0} src="/themes/blue-flower/blue3.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-upDown2 blur-sm opacity-70 top-4 left-40% w-16" alt="decoration" width={0} height={0} src="/themes/blue-flower/blue4.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-rotate4 blur-sm opacity-70 bottom-20% left-10% w-12" alt="decoration" width={0} height={0} src="/themes/blue-flower/blue5.png" />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute top-0 -left-40% w-70% opacity-70 blur-sm" alt="decoration" width={0} height={0} src="/themes/blue-flower/blue2.png" />


        <div className="absolute animate-slideInBottom bottom-0 right-0 h-full w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-upDown3 -bottom-40% -right-10% h-70%" alt="decoration" width={0} height={0} src="/themes/blue-flower/blue1.png" />
        </div>

        {props.children}

      </div>
    </div>
  );
}