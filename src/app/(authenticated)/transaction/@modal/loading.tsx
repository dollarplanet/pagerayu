import {SkeletonRect} from "@/components/skeleton-rect";

export default function Loading() {
  return (
    <div className="z-10 fixed top-0 left-0 flex items-center justify-center w-full h-view bg-black/30">
      <SkeletonRect className="h-72 max-w-72" />
    </div>
  );
}