import {useContext} from "react";
import {BiBookAdd} from "react-icons/bi";
import {StoryFormModalContext} from "../context/story-form-modal-context";

type Props = {
  url: string
}

export default function(props: Props) {
  const {openModal} = useContext(StoryFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white shadow-sm">
      <BiBookAdd size={18} />
      <p>Tambah Story</p>
    </div>
  );
}