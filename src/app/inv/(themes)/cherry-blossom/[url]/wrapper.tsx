import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";

type Props = {
  children: React.ReactNode;
}

export function Wrapper(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-white">
      <div className="relative flex flex-col items-center justify-center h-full w-full">
        <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src="/themes/cherry-blossom/bg.png" />

        <div className="absolute top-4 left-2 animate-upDown1">
          <Image priority onDragStart={e => e.preventDefault()} className="w-4 animate-rotate1 opacity-50" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/flower1.png" />
        </div>
        <div className="absolute animate-upDown2 top-40% left-12 ">
          <Image priority onDragStart={e => e.preventDefault()} className="w-6 animate-rotate2 opacity-20" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/flower1.png" />
        </div>
        <div className="absolute animate-upDown3 top-70% right-10">
          <Image priority onDragStart={e => e.preventDefault()} className="w-5 animate-rotate3 opacity-30" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/flower1.png" />
        </div>

        <div className="absolute top-8 left-32 animate-upDown2">
          <Image priority onDragStart={e => e.preventDefault()} className="w-8 animate-rotate4 opacity-50" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/flower2.png" />
        </div>
        <div className="absolute animate-upDown1 top-25% left-10% ">
          <Image priority onDragStart={e => e.preventDefault()} className="w-10 animate-rotate1 opacity-20" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/flower2.png" />
        </div>
        <div className="absolute animate-upDown4 top-80% left-30%">
          <Image priority onDragStart={e => e.preventDefault()} className="w-7 animate-rotate2 opacity-30" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/flower2.png" />
        </div>
        <div className="absolute top-70% left-50% animate-upDown2">
          <Image priority onDragStart={e => e.preventDefault()} className="w-8 animate-rotate3 opacity-50" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/flower2.png" />
        </div>

        {props.children}
        <div className="absolute top-0 -right-4 w-80% animate-slideInLeft">
          <div className="w-full animate-shakeRotateRight">
            <Image priority onDragStart={e => e.preventDefault()} className="w-full scale-x-flip" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/tree1.png" />
          </div>
        </div>
        <div className="absolute top-36 -right-4 w-50% animate-slideInLeft2">
          <div className="w-full animate-shakeRotateRight2">
            <Image priority onDragStart={e => e.preventDefault()} className="w-full scale-x-flip" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/tree2.png" />
          </div>
        </div>
      </div>
    </div>
  );
}