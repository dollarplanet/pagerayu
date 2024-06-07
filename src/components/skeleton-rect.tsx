import {ComponentProps} from "react";

export function SkeletonRect(props: ComponentProps<'div'>) {
  return (
    <div className={`bg-gray-50 rounded dark:bg-gray-200 w-full animate-pulse ${props.className}`}></div>
  );
}