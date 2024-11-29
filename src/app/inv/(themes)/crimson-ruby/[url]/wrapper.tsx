import { PageIndexContext } from "@/app/inv/context/page-index-context";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
}

export function Wrapper(props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-transparent py-16">
      <div className="flex flex-col items-center justify-center h-full w-full text-[#d8ae7f] bg-[radial-gradient(#BB1100,#600504)] border-y-8 border-[#BC592F] shadow-[0px_0px_60px_30px_black]">
        {props.children}
      </div>
    </div>
  );
}