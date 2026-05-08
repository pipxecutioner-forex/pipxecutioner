export const pxTransition = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1] as const,
};

export const pxPageVariants = {
  hidden: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};
