import { PageIndexContext } from "@/app/inv/context/page-index-context";
import Image from "next/image";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
}

export function BrideContainer(props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-transparent py-16 px-4 text-white bg-gradient-to-b from-[#750027] to-[#DB0049]">
      <div className="flex flex-col items-center justify-center h-full w-full">
        {props.children}
      </div>

      <div className="absolute top-0 left-0 w-full p-15% md:p-10%">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute bottom-0 left-0 w-60% animate-rotate4" src="/themes/red-autumn/red-autumn1.png" />
      </div>

      <div className="absolute bottom-0 left-0 w-full p-15% md:p-10%">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute top-0 right-0 w-60% animate-rotate4" src="/themes/red-autumn/red-autumn1.png" />
      </div>
    </div>
  );
}