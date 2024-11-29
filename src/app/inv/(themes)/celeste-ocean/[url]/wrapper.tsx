import { PageIndexContext } from "@/app/inv/context/page-index-context";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
}

export function Wrapper(props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-transparent py-16">
      <div className="flex flex-col items-center justify-center h-full w-full text-[#71bef1] bg-[radial-gradient(#1163ba,#062c63)] border-y-8 border-[#71bef1] shadow-[0px_0px_60px_30px_black]">
        {props.children}
      </div>
    </div>
  );
}