import {useContext} from "react";
import {BiVideo} from "react-icons/bi";
import {VideoModalContext} from "../context/video-modal-context";

type Props = {
  url: string,
  defaultValue?: string,
}

export default function(props: Props) {
  const {openModal} = useContext(VideoModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
      defaultValue: props.defaultValue,
    })} className="absolute cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white shadow-sm">
      <BiVideo size={18} />
      <p>Ganti Video</p>
    </div>
  );
}