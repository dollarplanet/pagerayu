import {SkeletonRect} from "@/components/skeleton-rect";

export default function Loading(): JSX.Element {
  return (
    <div className="w-full p-4">
      <SkeletonRect className="h-8 max-w-60 mb-4" />
      <SkeletonRect className="w-full max-w-96 h-40 md:h-48 lg:h-56 xl:h-72 mb-8" />
      <SkeletonRect className="h-4 max-w-48 mb-2" />
      <SkeletonRect className="h-[36px] max-w-md mb-4" />
      <SkeletonRect className="h-4 max-w-48 mb-2" />
      <SkeletonRect className="h-[36px] max-w-md mb-4" />
      <SkeletonRect className="h-4 max-w-48 mb-2" />
      <SkeletonRect className="h-3 max-w-96 mb-2" />
      <SkeletonRect className="h-[36px] max-w-md mb-4" />
      <SkeletonRect className="h-[36px] max-w-md" />
    </div>
  );
}
