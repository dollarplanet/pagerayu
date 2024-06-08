import {FloatingActionButton} from "@/components/floating-action-button";
import {SkeletonRect} from "@/components/skeleton-rect";
import Fallback from "./fallback";

export default function(): JSX.Element {
  return (
    <div className="w-full">
      <SkeletonRect className="h-[36px] w-[240px]" />
      <div className="flex gap-4 mt-4 mb-4">
        <SkeletonRect className="h-[36px] w-[320px]" />
        <SkeletonRect className="h-[36px] w-[64px]" />
      </div>
      <Fallback />
      <FloatingActionButton>
        <SkeletonRect className="h-[36px] w-[180px]" />
      </FloatingActionButton>
    </div>
  );
}
