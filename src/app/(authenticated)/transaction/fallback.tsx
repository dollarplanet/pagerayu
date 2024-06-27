import {SkeletonRect} from "@/components/skeleton-rect";

export function DataFallback() {
  return (
    <div className="flex flex-col gap-2">
      {[1, 2, 3, 4, 5].map(val => {
        return (
          <SkeletonRect key={val} className='h-[70px]' />
        );
      })}
    </div>
  );
}

export default function() {
  return (
    <div className="mt-9">
      <SkeletonRect className="h-16 md:h-6 w-full" />
      <SkeletonRect className="h-8 max-w-48 mt-3" />
      <SkeletonRect className="h-[280px] max-w-full md:max-w-[450px] mt-3" />
      <SkeletonRect className="h-8 max-w-48 mt-9 mb-4" />
      <div className="flex gap-4 mt-4 mb-4">
        <SkeletonRect className="h-[36px] max-w-96" />
        <SkeletonRect className="h-[36px] max-w-16" />
      </div>
      <DataFallback />
    </div>
  );
}