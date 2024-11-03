import {useContext} from "react";
import {PiCameraDuotone} from "react-icons/pi";
import {BrideFormModalContext} from "../context/bride-form-modal-context";

type Props = {
  url: string;
  bride: "man" | "woman";
}

export function BrideForm(props: Props) {
  const {openModal} = useContext(BrideFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
      bride: props.bride,
    })} className="absolute text-black cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white/50 backdrop-blur shadow-sm font-semibold">
      <PiCameraDuotone size={18} />
      <p>Ganti Foto</p>
    </div>
  );
}