import {ComponentProps} from "react";

export function SkeletonRect(props: ComponentProps<'div'>) {
  return (
    <div className={`bg-gray-500/5 rounded dark:bg-gray-500/20 w-full animate__animated animate__flash animate__slow animate__infinite ${props.className}`}></div>
  );
}