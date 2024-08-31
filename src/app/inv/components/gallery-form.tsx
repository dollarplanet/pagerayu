import {useContext} from "react";
import {BiImageAdd} from "react-icons/bi";
import {GalleryFormModalContext} from "../context/gallery-form-modal-context";

type Props = {
  url: string
}

export default function(props: Props) {
  const {openModal} = useContext(GalleryFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white shadow-sm">
      <BiImageAdd size={18} />
      <p>Tambah Foto</p>
    </div>
  );
}