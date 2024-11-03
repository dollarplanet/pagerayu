import {SkeletonRect} from "@/components/skeleton-rect";

export function Fallback() {
  return (
    <div className='flex flex-col gap-2'>
      {[1, 2, 3, 4, 5].map(val => {
        return (
          <SkeletonRect key={val} className='h-[120px] md:h-[70px]' />
        );
      })}
    </div>
  );
}