import {PageIndexContext} from "@/app/inv/context/page-index-context";
import {useContext} from "react";

type Props = {
  children: React.ReactNode;
}

export function FlatWrapper(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      <div className="relative flex flex-col items-center justify-center h-full w-full">
        {props.children}        
      </div>
    </div>
  );
}