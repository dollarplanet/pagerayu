import {SkeletonRect} from "@/components/skeleton-rect";
import {Fallback} from "./fallback";

export default function Loading(): JSX.Element {
  return (
    <div className="w-full p-4">
      <SkeletonRect className="h-[36px] max-w-[240px]" />
      <div className="flex gap-4 mt-4 mb-4">
        <SkeletonRect className="h-[36px] max-w-[320px]" />
        <SkeletonRect className="h-[36px] max-w-[64px]" />
      </div>
      <Fallback />
    </div>
  );
}
