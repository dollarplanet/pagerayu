import {swipeLeftProp} from "@/components/animation_props";
import {motion} from "framer-motion";
import Image from "next/image";

type DividerProps = {
  image?: string,
}

export function Divider(props: DividerProps) {
  return (
    <motion.div {...swipeLeftProp}>
      <div className="w-full flex justify-center px-12 md:px-16 py-8">
        <Image width={200} height={200} alt="image" className="w-full max-w-sm object-contain" src={props.image ?? ""} />
      </div>
    </motion.div>
  );
}
