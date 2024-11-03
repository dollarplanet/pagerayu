import {useContext} from "react";
import {StoryFormModalContext} from "../context/story-form-modal-context";
import {PiBookDuotone} from "react-icons/pi";

type Props = {
  url: string
}

export function StoryForm(props: Props) {
  const {openModal} = useContext(StoryFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white/50 backdrop-blur shadow-sm font-semibold">
      <PiBookDuotone size={18} />
      <p>Tambah Story</p>
    </div>
  );
}