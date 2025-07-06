"use client";

import { titleSlice } from "@/app/(authenticated)/zzz-slice/title-slice";
import { useAppDispatch, useAppSelector } from "@/store/store-type";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Pagerayu() {
  const pathname = usePathname();
  const title = useAppSelector(state => state.title.value);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (pathname.includes('/checkout')) {
      dispatch(titleSlice.actions.setTitle("Checkout"));
    } else if (pathname.includes('/invitation')) {
      dispatch(titleSlice.actions.setTitle("Undangan Anda"));
    } else if (pathname.includes('/create')) {
      dispatch(titleSlice.actions.setTitle("Buat Undangan"));
    } else if (pathname.includes('/transaction')) {
      dispatch(titleSlice.actions.setTitle("Transaksi"));
    } else if (pathname.includes('/trash')) {
      dispatch(titleSlice.actions.setTitle("Tempat Sampah"));
    } else {
      dispatch(titleSlice.actions.setTitle("Pagerayu"));
    }
  }, [pathname]);

  return (
    <div className="flex gap-2 items-center">
      <Link className="w-8 h-8" prefetch={false} href="/">
        <Image
          className="!w-8"
          alt="logo"
          width={0}
          height={0}
          src="/common/logo.png" />
      </Link>
      <h1 className="text-lg font-medium line-clamp-1">{title}</h1>
    </div>
  );
}
