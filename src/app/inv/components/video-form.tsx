import {useContext} from "react";
import {VideoModalContext} from "../context/video-modal-context";
import {PiVideoCameraDuotone} from "react-icons/pi";

type Props = {
  url: string,
  defaultValue?: string,
}

export function VideoForm(props: Props) {
  const {openModal} = useContext(VideoModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
      defaultValue: props.defaultValue,
    })} className="absolute text-black cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white/50 backdrop-blur shadow-sm font-semibold">
      <PiVideoCameraDuotone size={18} />
      <p>Ganti Video</p>
    </div>
  );
}