import {useContext} from "react";
import {PiCameraDuotone} from "react-icons/pi";
import IconButton from "@/components/icon-button";
import {BrideFormModalContext} from "../context/bride-form-modal-context";

type Props = {
  url: string;
  bride: "man" | "woman";
}

export default function(props: Props) {
  const {openModal} = useContext(BrideFormModalContext)!;

  return (
    <IconButton onClick={() => openModal({
      url: props.url,
      bride: props.bride,
    })} className="z-20 absolute flex items-center justify-center !p-0 text-black right-0 -top-2 !bg-white/50 backdrop-blur shadow-sm px-0.5 !rounded-full !max-h-8 !min-h-8 !min-w-8 !max-w-8">
      <PiCameraDuotone size={18} />
    </IconButton>
  );
}