import Image from "next/image";

export function Background() {
  return (
    <div className="w-full h-full relative">
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-30 top-50% right-24 w-24" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf1.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-30 top-16 right-52 w-32" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf2.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-30 top-40% left-24 w-40" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf3.png" />

      <div className="absolute top-32 left-10 w-32 h-32 box-border bg-red-300/30 blur rounded-full overflow-clip" />
      <div className="absolute top-24 left-52 w-12 h-12 box-border bg-red-300/10 blur rounded-full overflow-clip" />
      <div className="absolute -bottom-12 right-32 w-52 h-52 box-border bg-red-300/10 blur rounded-full overflow-clip" />
      <div className="absolute top-24 right-24 w-24 h-24 box-border bg-red-300/20 blur rounded-full overflow-clip" />
      <div className="absolute -bottom-1 -left-32 w-10 h-10 box-border bg-red-300/20 blur rounded-full overflow-clip" />
      <div className="absolute top-0 right-64 w-32 h-32 box-border bg-red-200/5 blur rounded-full overflow-clip" />
      <div className="absolute bottom-8 left-4 w-40 h-40 box-border bg-red-300/10 blur rounded-full overflow-clip" />
    </div>
  );
}