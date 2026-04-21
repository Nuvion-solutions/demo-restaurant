"use client";

import { motion } from "framer-motion";
import { curtainReveal } from "@/lib/animations";

interface CurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function CurtainReveal({
  children,
  className = "",
  delay = 0,
}: CurtainRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { clipPath: "inset(0 100% 0 0)" },
        visible: {
          clipPath: "inset(0 0% 0 0)",
          transition: {
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
