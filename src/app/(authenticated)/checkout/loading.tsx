import {SkeletonRect} from "@/components/skeleton-rect";

export default function Loading(): JSX.Element {
  return (
    <div className="w-full p-4">
      <SkeletonRect className="h-11 max-w-72" />
      <div className="flex flex-col gap-2 mt-4">
        {[1, 2, 3, 4, 5].map(val => {
          return (
            <SkeletonRect key={val} className='h-28 md:h-16' />
          );
        })}
      </div>
    </div>
  );
}
