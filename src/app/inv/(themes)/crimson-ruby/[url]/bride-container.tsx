import { PageIndexContext } from "@/app/inv/context/page-index-context";
import { useContext } from "react";

type Props = {
  children: React.ReactNode;
}

export function BrideContainer(props: Props) {
  const { onTouchEnd, onTouchMove, onTouchStart, onWheel } = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-transparent py-16">
      <div className="flex flex-col items-center justify-center h-full w-full text-[#B69064] bg-[radial-gradient(#BB1100,#600504)] shadow-[0px_0px_25px_30px_#600504]">
        {props.children}
      </div>
    </div>
  );
}