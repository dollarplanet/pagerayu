import Image from "next/image";

export function Background() {
  return (
    <div className="w-full h-full relative">
      <Image priority onDragStart={e => e.preventDefault()} className="absolute top-0 -left-4 w-30% blur" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/tree1.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="w-30% absolute bottom-0 -right-4 blur scale-x-flip" alt="decoration" width={0} height={0} src="/themes/cherry-blossom/tree2.png" />

      <div className="absolute top-4 left-2 w-32 h-32 box-border bg-red-300/30 blur rounded-full overflow-clip" />
      <div className="absolute -bottom-12 -right-8 w-52 h-52 box-border bg-red-300/10 blur rounded-full overflow-clip" />
      <div className="absolute -top-2 -right-1 w-24 h-24 box-border bg-red-300/20 blur backdrop-blur rounded-full overflow-clip" />
      <div className="absolute -bottom-1 -left-32 w-10 h-10 box-border bg-red-300/20 blur backdrop-blur rounded-full overflow-clip" />
      <div className="absolute top-0 right-0 w-12 h-12 box-border bg-red-200/50 blur backdrop-blur rounded-full overflow-clip" />
      <div className="absolute bottom-8 left-4 w-40 h-40 box-border bg-red-300/10 blur rounded-full overflow-clip" />
    </div>
  );
}