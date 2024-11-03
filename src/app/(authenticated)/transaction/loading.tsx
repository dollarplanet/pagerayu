import {SkeletonRect} from "@/components/skeleton-rect";
import {Fallback} from "./fallback";

export default function Loading(): JSX.Element {
  return (
    <>
      <SkeletonRect className="h-11 max-w-40 p-4" />
      <Fallback />
    </>
  );
}
