import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/common/logo.png";

type Props = {
  title?: string;
};

export function Pagerayu(props: Props) {
  return (
    <div className="flex gap-2 items-center">
      <Link className="w-8 h-8" prefetch={false} href="/">
        <Image
          className="!w-8"
          alt="logo"
          width={0}
          height={0}
          src={logo} />
      </Link>
      <h1 className="text-lg font-medium line-clamp-1">{props.title ?? "Pagerayu"}</h1>
    </div>
  );
}
