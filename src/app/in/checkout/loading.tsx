import {SkeletonRect} from "@/components/skeleton-rect";
import Fallback from "./fallback";

export default function(): JSX.Element {
  return (
    <div>
      <SkeletonRect className="h-[2.3rem] w-[15rem]" />
      <Fallback />
    </div>
  );
}
