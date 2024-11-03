import {useContext} from "react";
import {PiEnvelopeOpenDuotone} from "react-icons/pi";
import {GreetingModalContext} from "../context/greeting-modal-context";

type Props = {
  url: string,
  bg?: string,
  fg?: string,
}

export function GreetingForm(props: Props) {
  const {openModal} = useContext(GreetingModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className={`absolute animate-slideInLeft cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 backdrop-blur font-semibold shadow-sm ${props.bg ?? 'bg-white/40'} ${props.fg ?? 'text-black'}`}>
      <PiEnvelopeOpenDuotone size={18} />
      <p>Kirim Ucapan</p>
    </div>
  );
}