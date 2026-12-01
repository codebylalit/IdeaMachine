import type { Transition } from "framer-motion";

export const SPRING_POP: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 22,
  mass: 0.65,
};

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 26,
  mass: 0.8,
};

export const TACTILE_HOVER = {
  y: -1.5,
  scale: 1.015,
  transition: SPRING_POP,
};

export const TACTILE_TAP = {
  y: 2,
  scale: 0.96,
  transition: { duration: 0.08, ease: "easeOut" } as Transition,
};

export const TACTILE_SUBTLE_TAP = {
  scale: 0.965,
  transition: { duration: 0.08, ease: "easeOut" } as Transition,
};
