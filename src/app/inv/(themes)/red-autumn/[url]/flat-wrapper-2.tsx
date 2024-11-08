import { PageIndexContext } from "@/app/inv/context/page-index-context";
import Image from "next/image";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
}

export function FlatWrapper2(props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-gradient-to-b from-[#750027] to-[#DB0049]">
      <div className="relative flex flex-col items-center justify-center h-full w-full text-white">
        {props.children}
      </div>

      <div className="absolute bottom-0 left-0 w-full p-15% md:p-10%">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute top-0 right-0 w-60% animate-rotate4" src="/themes/red-autumn/red-autumn1.png" />
      </div>

      <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute -top-15% left-8 h-40% animate-upDown2" src="/themes/red-autumn/red-autumn2.png" />

    </div>
  );
}