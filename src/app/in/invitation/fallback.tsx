import {SkeletonRect} from "@/components/skeleton-rect";
import {ComponentProps} from "react";

export default function(props: ComponentProps<'div'>) {
  return (
    <div {...props} className={`flex flex-col gap-2 mt-4 ${props.className}`}>
      {[1, 2, 3, 4, 5].map(val => {
        return (
          <SkeletonRect key={val} className='h-[7rem] md:h-[4.5rem]' />
        );
      })}
    </div>
  );
}