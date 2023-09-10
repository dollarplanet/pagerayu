import {HTMLMotionProps} from "framer-motion";

const basicProp: HTMLMotionProps<"div"> = {
  transition: {duration: 1},
  viewport: {once: true, margin: "-100px"},
};

export const swipeUpProp: HTMLMotionProps<"div"> = {
  initial: {translateY: 80, opacity: 0},
  whileInView: {translateY: 0, opacity: 1},
  ...basicProp,
};

export const swipeLeftProp: HTMLMotionProps<"div"> = {
  initial: {translateX: 80, opacity: 0},
  whileInView: {translateX: 0, opacity: 1},
  ...basicProp,
};

export const swipeRightProp: HTMLMotionProps<"div"> = {
  initial: {translateX: -80, opacity: 0},
  whileInView: {translateX: 0, opacity: 1},
  ...basicProp,
};

export const wavingProp: HTMLMotionProps<"div"> = {
  animate: {rotate: [-5, 5], scaleX: [1, 0.95], scaleY: [1, 0.95]},
  transition: {repeatType: "mirror", repeat: Infinity, duration: 3, ease: "easeInOut"},
};
