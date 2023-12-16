import {swipeUpProp, wavingProp} from "@/components/animation-props";
import {motion} from "framer-motion";
import {Lora} from "next/font/google";
import {ReactNode} from "react";
import Image from "next/image";

const loraBoldItalic = Lora({
  style: "italic",
  weight: "700",
  subsets: ["latin"],
});

type QuoteBoxProps = {
  clockwise: boolean,
  children: ReactNode,
  decor?: string,
}

// QUOTE BOX
export function QuoteBox(props: QuoteBoxProps) {
  return (
    <motion.div {...swipeUpProp} className="relative">
      <div className="relative flex justify-center items-center">
        <div className={`relative px-96 py-12 flex justify-center items-center ${props.clockwise ? "rotate-6" : "-rotate-6"} -mt-10 bg-gradient-to-bl from-green-400 from-[5%] via-emerald-600 via-[30%] to-green-950 to-[90%] shadow-lg shadow-black/50 z-20`}>
          <div className={`w-screen md:w-96 px-8 justify-center ${props.clockwise ? "-rotate-6" : "rotate-6"}`}>
            <p className={`${loraBoldItalic.className} z-20 text-center text-white text-sm`}>{props.children}</p>
          </div>
        </div>
        {props.decor && <div className={`absolute ${props.clockwise ? "ml-64" : "mr-64"} -top-32 z-10 h-28 px-4 overflow-clip`}>
          <Image className="relative" alt="Decoration" src={props.decor ?? ""} width={120} height={150} />
          <motion.div {...wavingProp} className="relative">
            <div className="relative w-42 overflow-clip">
              <Image className="relative" alt="Decoration" src={props.decor ?? ""} width={120} height={150} />
            </div>
          </motion.div>
        </div>}
      </div>
    </motion.div>
  );
}
