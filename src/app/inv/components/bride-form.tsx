import {useContext} from "react";
import {BiEdit} from "react-icons/bi";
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
    })} className="z-20 absolute flex items-center justify-center !p-0 text-black right-0 -top-2 !bg-white shadow-sm shadow-black px-0.5 !rounded-full !max-h-8 !min-h-8 !min-w-8 !max-w-8">
      <BiEdit size={18} />
    </IconButton>
  );
}