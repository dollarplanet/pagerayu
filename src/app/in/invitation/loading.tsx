import {FloatingActionButton} from "@/components/floating-action-button";
import {SkeletonRect} from "@/components/skeleton-rect";
import Fallback from "./fallback";

export default function(): JSX.Element {
  return (
    <>
      <SkeletonRect className="h-[2.3em] w-[15em]" />
      <div className="flex gap-4 mt-4">
        <SkeletonRect className="h-[2.3em] w-[23em]" />
        <SkeletonRect className="h-[2.3em] w-[4em]" />
      </div>
      <Fallback />
      <FloatingActionButton>
        <SkeletonRect className="h-[2.3em] w-[10em]" />
      </FloatingActionButton>
    </>
  );
}
