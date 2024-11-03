import {useContext} from "react";
import {GalleryFormModalContext} from "../context/gallery-form-modal-context";
import {PiCameraPlusDuotone} from "react-icons/pi";

type Props = {
  url: string
}

export function GalleryForm(props: Props) {
  const {openModal} = useContext(GalleryFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white/50 backdrop-blur shadow-sm font-semibold">
      <PiCameraPlusDuotone size={18} />
      <p>Tambah Foto</p>
    </div>
  );
}