import {HTMLMotionProps} from "framer-motion";

const basicProp: HTMLMotionProps<any> = {
  transition: {duration: 1},
  viewport: {once: true, margin: "-100px"},
};

export const swipeUpProp: HTMLMotionProps<any> = {
  initial: {translateY: 80, opacity: 0},
  whileInView: {translateY: 0, opacity: 1},
  ...basicProp,
};

export const swipeLeftProp: HTMLMotionProps<any> = {
  initial: {translateX: 80, opacity: 0},
  whileInView: {translateX: 0, opacity: 1},
  ...basicProp,
};

export const swipeRightProp: HTMLMotionProps<any> = {
  initial: {translateX: -80, opacity: 0},
  whileInView: {translateX: 0, opacity: 1},
  ...basicProp,
};

export const wavingProp: HTMLMotionProps<any> = {
  animate: {rotate: [-5, 5], scaleX: [1, 0.95], scaleY: [1, 0.95]},
  transition: {repeatType: "mirror", repeat: Infinity, duration: 3, ease: "easeInOut"},
};

export const pulseProp: HTMLMotionProps<any> = {
  animate: {scale: [1, 1.1]},
  transition: {repeatType: "mirror", repeat: Infinity, duration: 0.5, ease: "easeInOut"},
};
