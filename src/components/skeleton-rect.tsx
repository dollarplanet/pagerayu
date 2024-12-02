import {ComponentProps} from "react";

export function SkeletonRect(props: ComponentProps<'div'>) {
  return (
    <div className={`bg-gray-500/20 rounded w-full animate-pulse ${props.className}`}></div>
  );
}