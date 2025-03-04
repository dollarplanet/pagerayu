import dayjs from "dayjs";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="text-white bg-gray-800 py-8 px-8 md:px-32">
      <div className="flex flex-col gap-1 text-sm">
        <h3 className="font-bold !text-lg">Kebijakan Pagerayu</h3>
        <Link prefetch={false} href="/privacy">Kebijakan Privasi</Link>
        <Link prefetch={false} href="/refund-policy">Kebijakan Pengembalian Dana</Link>
        <Link prefetch={false} href="/delivery-policy">Kebijakan Pengiriman</Link>
      </div>

      <div className="flex flex-col items-center gap-1 mt-4">
        <h3 className="text-lg font-bold">Pagerayu.com</h3>
        {/* <p className="text-xs">PT Wahyu Future Tech</p> */}
        <p className="text-xs">Copyright © {dayjs().year()} Pagerayu.com All rights reserved</p>
      </div>
    </footer>
  );
}