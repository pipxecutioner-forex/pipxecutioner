"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { pxTransition, pxPageVariants } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return <div className="w-full flex-grow flex flex-col z-10 relative">{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      animate="enter"
      exit="exit"
      variants={pxPageVariants}
      transition={pxTransition}
      className="w-full flex-grow flex flex-col z-10 relative"
    >
      {children}
    </motion.div>
  );
}
