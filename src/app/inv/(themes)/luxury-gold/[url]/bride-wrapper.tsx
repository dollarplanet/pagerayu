export function BrideWrapper({children}: {children: React.ReactNode}) {
  return (
    <div className="relative px-30% py-30% box-border">
      <div className="absolute animate-slideInBottom top-4 left-2 w-full h-full box-border bg-[#B69064]/5 blur rounded-full overflow-clip" />
      <div className="absolute animate-slideInLeft -top-12 -left-8 w-80% h-80% box-border bg-[#B69064]/5 blur-lg rounded-full overflow-clip" />
      <div className="absolute animate-slideInTop3 -top-2 -right-1 w-80% h-80% box-border bg-[#B69064]/5 blur backdrop-blur rounded-full overflow-clip" />
      <div className="absolute animate-slideInLeft -bottom-1 -left-32 w-50% h-50% box-border bg-[#B69064]/5 blur backdrop-blur rounded-full overflow-clip" />
      <div className="absolute animate-slideInTop4 top-0 right-0 w-10% h-10% box-border bg-[#B69064]/5 blur-sm backdrop-blur rounded-full overflow-clip" />
      <div className="absolute animate-slideInBottom2 bottom-8 left-4 w-5% h-5% box-border bg-[#B69064]/5 blur-sm rounded-full overflow-clip" />

      <div className="absolute animate-fadeIn border-8 border-[#B69064] backdrop-blur top-0 left-0 w-full h-full rounded-full bg-gradient-to-b from-[#A07148] to-[#0A0400] overflow-clip">
        {children}
      </div>
    </div>
  );
}