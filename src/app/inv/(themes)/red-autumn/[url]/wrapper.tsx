import { PageIndexContext } from "@/app/inv/context/page-index-context";
import Image from "next/image";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
}

export function Wrapper(props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-transparent py-16 px-4 text-[#750027] bg-gradient-to-b from-[#750027] to-[#DB0049]">
      <div className="flex flex-col items-center justify-center h-full w-full bg-white shadow-md shadow-black/50">
        {props.children}
      </div>

      <div className="absolute top-0 left-0 flex flex-col items-center justify-center h-full w-full bg-transparent">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute top-16 m-2 right-4 w-60%" src="/themes/red-autumn/red-autumn4.png" />
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute bottom-16 left-4 m-2 w-60% rotate-180" src="/themes/red-autumn/red-autumn4.png" />
      </div>

      <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute -top-15% right-8 h-40% animate-upDown2" src="/themes/red-autumn/red-autumn2.png" />

      <div className="absolute top-0 left-0 w-full p-15% md:p-10%">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute bottom-0 left-0 w-60% animate-rotate4" src="/themes/red-autumn/red-autumn1.png" />
      </div>

      <div className="absolute bottom-0 left-0 w-full p-15% md:p-10%">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute top-0 right-0 w-60% animate-rotate4" src="/themes/red-autumn/red-autumn1.png" />
      </div>
    </div>
  );
}