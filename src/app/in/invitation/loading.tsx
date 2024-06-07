import {FloatingActionButton} from "@/components/floating-action-button";
import {SkeletonRect} from "@/components/skeleton-rect";
import Fallback from "./fallback";

export default function(): JSX.Element {
  return (
    <>
      <SkeletonRect className="h-[2.3rem] w-[15rem]" />
      <div className="flex gap-4 mt-4">
        <SkeletonRect className="h-[2.3rem] w-[23rem]" />
        <SkeletonRect className="h-[2.3rem] w-[4rem]" />
      </div>
      <Fallback />
      <FloatingActionButton>
        <SkeletonRect className="h-[2.3rem] w-[10rem]" />
      </FloatingActionButton>
    </>
  );
}
