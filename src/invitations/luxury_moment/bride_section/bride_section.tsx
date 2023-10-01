import {swipeUpProp, wavingProp} from "@/components/animation_props";
import {Bride} from "@/models/bride";
import {ForwardRefComponent, HTMLMotionProps, motion} from "framer-motion";
import {Berkshire_Swash, Lora} from "next/font/google";
import Image from "next/image";

const berkshireSwash = Berkshire_Swash({
  weight: "400",
  subsets: ["latin"],
});

const loraBoldItalic = Lora({
  style: "italic",
  weight: "700",
  subsets: ["latin"],
});

type BridgeSectionProps = {
  isMan: boolean,
  data: Bride,
  frame?: string,
  id?: string,
  name: string
}

// FRAME PENGANTIN
export function BrideSection(props: BridgeSectionProps & React.ComponentProps<ForwardRefComponent<HTMLDivElement, HTMLMotionProps<"div">>>) {
  return (
    <motion.div onViewportEnter={props.onViewportEnter} {...swipeUpProp}>
      <div id={props.id} className="relative z-20 flex flex-col items-center text-center">
        <div className="relative w-60 h-60">
          <motion.div {...wavingProp} className="absolute w-60 h-60 m-auto left-0 right-0">
            <Image width={200} height={200} alt="image" className="w-60 h-60 m-auto left-0 right-0" src={props.frame ?? ""} />
          </motion.div>
          <div className="absolute w-44 h-44 m-auto left-0 right-0 top-8 overflow-clip rounded-[50%] box-border">
            <Image width={200} height={200} alt="image" className="relative object-cover h-full" src={props.data.forms?.foto?.value ?? ""} />
          </div>
        </div>
        <p className={`${berkshireSwash.className} text-4xl`}>{props.name}</p>
        <p className="font-bold blur-[0.5px] text-amber-600">{props.isMan ? "Putra dari" : "Putri dari"}</p>
        <p className={`${loraBoldItalic.className} text-lg`}>{props.data.forms?.ayah?.value} &</p>
        <p className={`${loraBoldItalic.className} text-lg`}>{props.data.forms?.ibu?.value}</p>
      </div>
    </motion.div>
  );
}
