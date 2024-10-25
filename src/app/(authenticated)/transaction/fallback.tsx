import {SkeletonRect} from "@/components/skeleton-rect";

export function DataFallback() {
  return (
    <div className="flex flex-col gap-2">
      {[1, 2, 3, 4, 5].map(val => {
        return (
          <SkeletonRect key={val} className='h-24' />
        );
      })}
    </div>
  );
}

export function Fallback() {
  return (
    <div>
      <div className="flex gap-4 mb-4">
        <SkeletonRect className="h-[36px] max-w-96" />
        <SkeletonRect className="h-[36px] max-w-16" />
      </div>
      <DataFallback />
    </div>
  );
}