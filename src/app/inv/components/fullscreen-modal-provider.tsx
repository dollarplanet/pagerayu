"use client";

import { useContext } from "react";
import { FullscreenModalContext } from "../context/fullscreen-modal-context";

export function FullscreenModalProvider({ children }: any) {
  const { open, setOpen } = useContext(FullscreenModalContext)!;

  const onClick = async () => {
    setOpen(false);
    try {
      await document.documentElement.requestFullscreen();
      await screen.orientation.lock("portrait");
    } catch {
      // do nothing
    }
  };

  return (
    <>
      {open && <div className="fixed top-0 left-0 w-full h-full bg-black/70 backdrop-blur z-[100000000] flex items-center justify-center p-4">
        <div onClick={onClick} className="py-4 px-8 font-bold text-white bg-black rounded-full cursor-pointer hover:scale-105 text-lg shadow-lg shadow-white/30 animate-heartbeat">Buka Undangan</div>
      </div>}

      {children}
    </>
  );
}