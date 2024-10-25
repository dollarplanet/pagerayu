import {useContext} from "react";
import {GiftFormModalContext} from "../context/gift-form-modal-context";
import {PiCreditCardDuotone} from "react-icons/pi";

type Props = {
  url: string
}

export function GiftForm(props: Props) {
  const {openModal} = useContext(GiftFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute text-black cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white/50 backdrop-blur shadow-sm font-semibold">
      <PiCreditCardDuotone size={18} />
      <p>Tambah Rekening</p>
    </div>
  );
}