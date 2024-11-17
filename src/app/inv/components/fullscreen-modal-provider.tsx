"use client";

import { useContext } from "react";
import { Button } from "@/components/button";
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
      {open && <div className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur z-[100000000] flex items-center justify-center p-4">
        <div onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <p className="font-bold text-sm">Bukan undangan fullscreen?</p>
          <div className="flex gap-2">
            <Button onClick={onClick} type="submit" form="container">Buka Undangan</Button>
          </div>
        </div>
      </div>}

      {children}
    </>
  );
}