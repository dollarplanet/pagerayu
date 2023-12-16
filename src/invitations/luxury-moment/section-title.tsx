import {swipeLeftProp} from "@/components/animation-props";
import {ForwardRefComponent, HTMLMotionProps, motion} from "framer-motion";
import {Pacifico} from "next/font/google";
import {ReactNode} from "react";

type SectionTitleProps = React.ComponentProps<ForwardRefComponent<HTMLDivElement, HTMLMotionProps<"div">>>;

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

export function SectionTitle(props: SectionTitleProps) {
  return (
    <motion.div onViewportEnter={props.onViewportEnter} id={props.id} {...swipeLeftProp} className={props.className}>
      <p ref={props.ref} className={`${pacifico.className} text-center text-4xl`}>{props.children as ReactNode}</p>
    </motion.div>
  );
}
