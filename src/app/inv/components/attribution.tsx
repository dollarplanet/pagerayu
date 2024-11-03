import Link from "next/link";
import {PiInfoDuotone} from "react-icons/pi";

type Props = {
  source: string;
  bg?: string,
  fg?: string,
}

export function Attribution(props: Props) {
  return (
    <Link prefetch={false} href={props.source} target="_blank" className={`absolute animate-slideInLeft z-[5000] top-3 right-0 flex gap-1 items-center rounded-l-full pr-4 pl-1 py-0.5 backdrop-blur font-semibold shadow-sm ${props.bg ?? 'bg-white/40'} ${props.fg ?? 'text-black'}`}>
      <PiInfoDuotone size={10} />
      <p className="text-xxs">Aset Desain Oleh</p>
    </Link>
  );
}