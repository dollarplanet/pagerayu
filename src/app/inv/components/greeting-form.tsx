import {useContext} from "react";
import {BiEnvelopeOpen} from "react-icons/bi";
import {GreetingModalContext} from "../context/greeting-modal-context";

type Props = {
  url: string
}

export default function(props: Props) {
  const {openModal} = useContext(GreetingModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white shadow-sm">
      <BiEnvelopeOpen size={18} />
      <p>Kirim Ucapan</p>
    </div>
  );
}