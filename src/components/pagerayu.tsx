import Image from "next/image";

type Props = {
  title?: string;
};

export function Pagerayu(props: Props) {
  return (
    <div className="flex gap-2 items-center">
      <Image
        className="w-8 h-8"
        alt="logo"
        width={50}
        height={50}
        src="/logo-b.png" />
      <h1 className="text-lg font-medium line-clamp-1">{props.title ?? "Pagerayu"}</h1>
    </div>
  );
}
