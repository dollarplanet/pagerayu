import {useContext} from "react";
import {CoverFormModalContext} from "../context/cover-form-modal-context";
import {PiCameraDuotone} from "react-icons/pi";

type Props ={
  url: string
}

export function CoverForm(props: Props) {
  const {openModal} = useContext(CoverFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute cursor-pointer z-50 top-8 left-0 flex gap-2 items-center rounded-r-full px-4 py-2 font-semibold bg-white/50 backdrop-blur shadow-sm">
      <p>Ganti Sampul</p>
      <PiCameraDuotone size={18} />
    </div>
  );
}