import {SkeletonRect} from "@/components/skeleton-rect";
import Fallback from "./fallback";

export default function(): JSX.Element {
  return (
    <div>
      <SkeletonRect className="h-11 w-72" />
      <Fallback />
    </div>
  );
}
