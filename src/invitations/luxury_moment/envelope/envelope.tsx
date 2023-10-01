import {pulseProp} from "@/components/animation_props";
import AudioCaution from "@/components/audio_caution/audio_caution";
import {Bride} from "@/models/bride";
import {motion} from "framer-motion";
import {Pacifico} from "next/font/google";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

type Props = {
  opened: boolean,
  onClick: () => void,
  title?: string,
  brides: [Bride, Bride],
  cover?: string,
}

export function Envelope(props: Props) {
  console.log(props.brides);
  return (
    <div className={`${props.opened ? "hidden" : "block"} text-white absolute left-0 top-0 w-full h-full bg-gradient-to-b from-black to-emerald-800 z-50`}>
      <div className="w-full h-full absolute top-0 left-0 bg-cover bg-center opacity-30 z-10" style={{backgroundImage: `url('${props.cover}')`}} />
      <div className="h-full w-full relative z-50 flex flex-col gap-8 justify-start items-center pb-20 pt-10">
        <p className="grow">{props.title}</p>
        <div className={`${pacifico.className} text-2xl flex flex-col items-center`}>
          <p>{props.brides[0].forms?.panggilan?.value} & {props.brides[1].forms?.panggilan?.value}</p>
        </div>
        <motion.button {...pulseProp} onClick={props.onClick} className="bg-transparent border-2 border-white rounded-md px-4 py-2 font-bold">
          Buka Undangan
        </motion.button>
        <AudioCaution />
      </div>
    </div>
  );
}
