"use client";

import { useContext } from "react";
import { FullscreenModalContext } from "../context/fullscreen-modal-context";
import Image from "next/image";
import { ScreenContext } from "../context/screen-context";

export function FullscreenModalProvider({ children }: any) {
  const { open, setOpen } = useContext(FullscreenModalContext)!;
  const {requestFullscreen} = useContext(ScreenContext)!;

  const onClick = async () => {
    setOpen(false);
    await requestFullscreen();
  };

  return (
    <>
      {open && <div className="fixed top-0 left-0 w-full h-full bg-black/70 backdrop-blur z-[100000000] flex items-center justify-center p-4">
        <div onClick={onClick} className="flex gap-2 items-center py-4 px-8 text-black font-medium bg-gray-400 rounded-full cursor-pointer hover:scale-105 text-lg shadow-lg shadow-white/30">
          <Image
            className="!w-8 rounded-md"
            alt="logo"
            width={0}
            height={0}
            src="/common/logo.png" />
          Buka Undangan
        </div>
      </div>}

      {children}
    </>
  );
}