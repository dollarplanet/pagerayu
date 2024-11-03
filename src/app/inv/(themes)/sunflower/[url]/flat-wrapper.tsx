import {PageIndexContext} from "@/app/inv/context/page-index-context";
import {useContext} from "react";

type Props = {
  children: React.ReactNode;
}

export function FlatWrapper(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="text-yellow-950 relative overflow-hidden h-view bg-gradient-to-b from-[#FFE67C] to-[#FFF1B8]">
      <div className="relative flex flex-col items-center justify-center h-full w-full">
        {props.children}        
      </div>
    </div>
  );
}