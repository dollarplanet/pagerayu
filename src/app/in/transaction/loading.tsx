import {SkeletonRect} from "@/components/skeleton-rect";
import Fallback from "./fallback";

export default function(): JSX.Element {
  return (
    <>
      <SkeletonRect className="h-[36px] w-36" />
      <Fallback />
    </>
  );
}
