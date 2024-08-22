import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";

type Props = {
  children: React.ReactNode;
}

export default function(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view mb-[1px]">
      <Image className="animate-fadeInFast w-full h-full object-cover z-0" alt="decoration" fill width={0} height={0} src="/templates/forest/bg.png" />

      <div className="relative flex flex-col items-center justify-between h-full w-full">
        <div className="animate-slideInTop -mt-20 md:-mt-32 z-1">
          <Image className="w-full animate-shakeRotate" alt="decoration" width={0} height={0} src="/templates/forest/a4.png" />
        </div>

        {props.children}

        <div className="animate-slideInBottom -mb-10 md:-mb-32 z-1">
          <Image className="w-full animate-shakeRotate" alt="decoration" width={0} height={0} src="/templates/forest/a3.png" />
        </div>
      </div>
    </div>
  );
}