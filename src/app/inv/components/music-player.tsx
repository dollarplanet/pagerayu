"use client";

import Image from "next/image";
import React, {useContext} from "react";
import {PiGuitarDuotone, PiMusicNoteFill} from "react-icons/pi";
import {MusicModalContext} from "../context/music-form-modal-context";
import ReactPlayer from "react-player/youtube";
import vinyl from "@/assets/common/vinyl.png";

type Props = {
  edit?: boolean;
  music: string;
  url: string;
}

export default function(props: Props) {
  const {openModal, playing, setPlaying} = useContext(MusicModalContext)!;

  return (    
      <div className="flex items-center justify-end md:w-96 cursor-pointer">
        <div className="fixed -top-40 -left-40 opacity-0">
          <ReactPlayer url={props.music} width={1} height={1} playing={playing} />
        </div>

        {props.edit && <div onClick={() => openModal({
          url: props.url,
          defaultValue: props.music,
        })} className="bg-white/50 backdrop-blur cursor-pointer font-semibold rounded-l-full py-1 px-4 pr-10 line-clamp-1 -mr-8 flex gap-2 items-center shadow">
          <PiGuitarDuotone size={18} />
          Ganti Musik
        </div>}
        <div onClick={() => setPlaying(prev => !prev)} className="relative flex justify-center items-center rounded-full w-10 h-10">
          <Image src={vinyl} alt="cover" fill className={`"object-cover ${playing && "animate-rotateFast"}`} />
          <div className={`absolute -top-1 -left-1 text-white rounded-full p-0.5 ${playing ? "animate-heartbeat bg-green-600" : "bg-red-500"} shadow-md`}>
            <PiMusicNoteFill />
          </div>
        </div>
      </div>
  );
}