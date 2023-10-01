import {swipeUpProp} from "@/components/animation_props";
import {dateOnlyFormated, timeOnlyFormated} from "@/helpers/date_formatter";
import {Timestamp} from "firebase/firestore";
import {motion} from "framer-motion";
import {Lora} from "next/font/google";
import Image from "next/image";

const loraBoldItalic = Lora({
  style: "italic",
  weight: "700",
  subsets: ["latin"],
});

type AddressBoxProps = {
  title?: string,
  date?: Timestamp,
  address?: string,
  decor?: string,
}

// ADDRESS BOX
export function AddressBox(props: AddressBoxProps) {
  return (
    <motion.div {...swipeUpProp}>
      <div className="relative text-center">
        <div className="absolute z-20 px-4">
          {props.decor && <Image alt="Decoration" src={props.decor} width={120} height={200} />}
        </div>
        <div className="relative flex flex-col items-center m-4 p-4 bg-white/30 border-4 border-white/40 rounded-xl">
          <p className={`${loraBoldItalic.className} font-bold text-2xl mb-4`}>{props.title}</p>
          <p>{dateOnlyFormated(props.date?.toMillis() ?? 0)}</p>
          <p>Pukul <span className="font-bold">{timeOnlyFormated(props.date?.toMillis() ?? 0)}</span></p>
          <p className="mt-4 text-lg">Lokasi</p>
          <p className="text-sm font-bold">{props.address}</p>
          <p className="text-sm font-bold">Link Google Maps</p>
        </div>
      </div>
    </motion.div>
  );
}
