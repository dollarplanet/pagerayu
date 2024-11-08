import Image from "next/image";

const lentera = "/themes/islamic-blue/lentera.png";

export function Background() {
  return (
    <div className="w-full h-full relative">
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur opacity-30 top-0 -right-0 w-10%" alt="decoration" width={0} height={0} src={lentera} />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur opacity-30 top-0 right-0 w-20%" alt="decoration" width={0} height={0} src={lentera} />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur opacity-30 -top-28 left-0 w-30%" alt="decoration" width={0} height={0} src={lentera} />

      <div className="absolute top-32 left-10 w-32 h-32 box-border bg-blue-300/30 blur rounded-full overflow-clip" />
      <div className="absolute top-24 left-52 w-12 h-12 box-border bg-blue-300/10 blur rounded-full overflow-clip" />
      <div className="absolute -bottom-12 right-32 w-52 h-52 box-border bg-blue-300/10 blur rounded-full overflow-clip" />
      <div className="absolute top-24 right-24 w-24 h-24 box-border bg-blue-300/20 blur rounded-full overflow-clip" />
      <div className="absolute -bottom-1 -left-32 w-10 h-10 box-border bg-blue-300/20 blur rounded-full overflow-clip" />
      <div className="absolute top-0 right-64 w-32 h-32 box-border bg-blue-200/5 blur rounded-full overflow-clip" />
      <div className="absolute bottom-8 left-4 w-40 h-40 box-border bg-blue-300/10 blur rounded-full overflow-clip" />
    </div>
  );
}