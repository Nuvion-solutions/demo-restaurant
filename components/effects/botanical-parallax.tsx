"use client";

import { useScroll, useTransform, motion, useReducedMotion } from "framer-motion";
import { FernLeaf, SingleLeaf, Branch, Sprig, OakLeaf } from "./botanical-svgs";

export default function BotanicalParallax() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 3000], [0, -420]);
  const y2 = useTransform(scrollY, [0, 3000], [0, -210]);
  const y3 = useTransform(scrollY, [0, 3000], [0, -300]);
  const y4 = useTransform(scrollY, [0, 3000], [0, -150]);
  const y5 = useTransform(scrollY, [0, 3000], [0, -360]);
  const y6 = useTransform(scrollY, [0, 3000], [0, -180]);
  const y7 = useTransform(scrollY, [0, 3000], [0, -270]);
  const y8 = useTransform(scrollY, [0, 3000], [0, -120]);

  if (prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden hidden md:block">
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[8%] right-[3%] text-[#1C3A2A] opacity-[0.07]"
      >
        <FernLeaf className="w-40 h-40" />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-[22%] left-[2%] text-[#1C3A2A] opacity-[0.06]"
      >
        <SingleLeaf className="w-28 h-28" />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute top-[38%] right-[6%] text-[#1C3A2A] opacity-[0.08]"
      >
        <Branch className="w-36 h-24" />
      </motion.div>

      <motion.div
        style={{ y: y4 }}
        className="absolute top-[55%] left-[4%] text-[#1C3A2A] opacity-[0.07]"
      >
        <Sprig className="w-20 h-32" />
      </motion.div>

      <motion.div
        style={{ y: y5 }}
        className="absolute top-[65%] right-[2%] text-[#1C3A2A] opacity-[0.06]"
      >
        <OakLeaf className="w-32 h-32" />
      </motion.div>

      <motion.div
        style={{ y: y6 }}
        className="absolute top-[78%] left-[7%] text-[#1C3A2A] opacity-[0.09]"
      >
        <FernLeaf className="w-24 h-24" />
      </motion.div>

      <motion.div
        style={{ y: y7 }}
        className="absolute top-[88%] right-[10%] text-[#1C3A2A] opacity-[0.06]"
      >
        <SingleLeaf className="w-36 h-36" />
      </motion.div>

      <motion.div
        style={{ y: y8 }}
        className="absolute top-[48%] left-[45%] text-[#1C3A2A] opacity-[0.05]"
      >
        <Branch className="w-48 h-32" />
      </motion.div>
    </div>
  );
}
