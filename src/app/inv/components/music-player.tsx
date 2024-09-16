import IconButton from "@/components/icon-button";
import Image from "next/image";
import {useContext} from "react";
import {BiEdit} from "react-icons/bi";
import {PiMusicNoteFill, PiShareFatDuotone} from "react-icons/pi";
import {MusicModalContext} from "../context/music-form-modal-context";

type Props = {
  edit?: boolean;
  music: string;
  url: string;
}

export default function(props: Props) {
  const {openModal} = useContext(MusicModalContext)!;
  
  return (
    <div className="relative flex flex-col md:flex-col-reverse items-end gap-3">
      <IconButton className="!rounded-full !bg-white/20 backdrop-blur !min-h-8 !min-w-8 !max-h-8 !max-w-8"><PiShareFatDuotone className="w-full" /></IconButton>
      <div className="flex items-center justify-end md:w-96">
        {props.edit && <div onClick={() => openModal({
          url: props.url,
          defaultValue: props.music,
        })} className="bg-white cursor-pointer rounded-l-full py-1 px-4 pr-10 line-clamp-1 -mr-8 flex gap-2 items-center shadow">
          <BiEdit size={18} />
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
  );
}