"use client";

import IconButton from "@/components/icon-button";
import Image from "next/image";
import {PiBirdDuotone, PiBirdFill, PiChatCircleDotsDuotone, PiChatCircleDotsFill, PiConfettiDuotone, PiConfettiFill, PiEnvelopeDuotone, PiEnvelopeFill, PiGiftDuotone, PiGiftFill, PiHandshakeDuotone, PiHandshakeFill, PiHeartDuotone, PiHeartFill, PiImageDuotone, PiImageFill, PiMusicNoteFill, PiShareFatDuotone, PiVideoDuotone, PiVideoFill, } from "react-icons/pi";
import Snow from "../components/snow";
import {useContext} from "react";
import {PageIndexContext} from "../context/page-index-context";
import {BiEdit} from "react-icons/bi";

type Props = {
  children: React.ReactNode;
  edit?: boolean;
  Cover: () => React.ReactNode;
}

export default function({children, Cover, edit}: Props) {
  const {page, setPage} = useContext(PageIndexContext)!;

  return (
    <div className="flex h-view relative bg-white">
      <div className={`transition-all duration-[2s] ${(page > 0) && "-mt-[3000px]"} md:mt-0 overflow-clip h-full w-full flex-1 fixed md:relative top-0 left-0 z-50`}>
        <Cover />
        <div className={`${(page > 0) && "hidden"} md:block fixed h-full w-full z-[100]`}>
          <Snow />
        </div>
      </div>
      <div className={`transition-all duration-[0.5s] relative bg-white h-view scroll-auto snap-mandatory snap-y w-full overflow-y-auto no-bar overflow-x-clip md:${(page > 0) ? "w-[500px]" : "w-0"} md:z-50 overflow-clip`}>
        <div className={`transition-all duration-[0.5s] flex flex-col fixed bottom-0 right-0 md:${(page > 0) ? "right-[500px]" : "right-0"} ${(page > 0) ? "opacity-100" : "opacity-0"} p-4 w-full md:w-20 md:h-view z-30 items-end gap-1`}>
          <div className="relative flex flex-col md:flex-col-reverse items-end gap-3">
            <IconButton className="!rounded-full !bg-white/20 backdrop-blur !min-h-8 !min-w-8 !max-h-8 !max-w-8"><PiShareFatDuotone className="w-full" /></IconButton>
            <div className="flex items-center justify-end md:w-96">
              {edit && <div className="bg-white cursor-pointer rounded-l-full py-1 px-4 pr-10 line-clamp-1 -mr-8 flex gap-2 items-center shadow">
                <BiEdit size={18}/>
                Ganti Musik
              </div>}
              <div className="relative flex justify-center items-center rounded-full bg-gray-100 shadow-md shadow-white w-10 h-10">
                <Image src="/image/vinyl.png" alt="cover" fill className="object-cover animate-shakeSpin" />
                <div className="absolute -top-1 -left-1 text-white rounded-full p-0.5 bg-red-500 animate-heartbeat shadow-md">
                  <PiMusicNoteFill />
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1" />
          <div className="relative flex items-center justify-center h-11 w-auto md:h-auto md:w-11 flex-row md:flex-col rounded-full bg-white/20 backdrop-blur shadow-md px-1 py-0 md:px-0 md:py-1">
            {/* <IconButton className={`!rounded-full transition-all ${(page === 0) ? "!bg-green-900/50" : "!bg-transparent"}`} onClick={() => setPage(0)}><BiEnvelope size={20} /></IconButton> */}
            <IconButton className={`!rounded-full transition-all ${(page === 1) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(1)}>{(page === 1) ? <PiEnvelopeFill size={20} /> : <PiEnvelopeDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 2) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(2)}>{(page === 2) ? <PiHeartFill size={20} /> : <PiHeartDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 3) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(3)}>{(page === 3) ? <PiImageFill size={20} /> : <PiImageDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 4) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(4)}>{(page === 4) ? <PiHandshakeFill size={20} /> : <PiHandshakeDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 5) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(5)}>{(page === 5) ? <PiConfettiFill size={20} /> : <PiConfettiDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 6) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(6)}>{(page === 6) ? <PiBirdFill size={20} /> : <PiBirdDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 7) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(7)}>{(page === 7) ? <PiVideoFill size={20} /> : <PiVideoDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 8) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(8)}>{(page === 8) ? <PiGiftFill size={20} /> : <PiGiftDuotone size={20} />}</IconButton>
            <IconButton className={`!rounded-full transition-all ${(page === 9) ? "!bg-white/20 backdrop-blur" : "!bg-transparent"}`} onClick={() => setPage(9)}>{(page === 9) ? <PiChatCircleDotsFill size={20} /> : <PiChatCircleDotsDuotone size={20} />}</IconButton>
          </div>
        </div>
        <div>
          {children}
        </div>
      </div>
    </div>
  );
}