import {ComponentProps} from "react";

export function SkeletonRect(props: ComponentProps<'div'>) {
  return (
    <div className={`bg-gray-500/5 rounded dark:bg-gray-500/20 w-full animate-pulse ${props.className}`}></div>
  );
}