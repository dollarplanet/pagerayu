import Image from "next/image";
import Link from "next/link";

export function Pagerayu() {
  return (
    <div>
      <Link className="flex gap-2 items-center" prefetch={false} href="/">
        <Image
          className="w-8 h-8"
          alt="logo"
          width={50}
          height={50}
          src="/logo-b.png" />
        <h1 className="text-lg font-medium">Pagerayu</h1>
      </Link>
    </div>
  );
}
