"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import LoyaltyWidget from "@/components/ai/loyalty-widget";

export default function LoyaltySection() {
  return (
    <section id="loyalty" className="bg-[#F2EDE4] py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-4"
          >
            The Verdant Circle
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant text-[#1A1A1A] text-5xl md:text-6xl font-light"
          >
            After the Last Course
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-jost text-[#7A6E65] text-base mt-6 max-w-lg mx-auto leading-relaxed"
          >
            The relationship doesn&apos;t end when the evening does. See how Verdant
            follows up with every guest — a personal touch that turns a dinner into
            the beginning of something longer.
          </motion.p>
        </motion.div>

        <LoyaltyWidget />
      </div>
    </section>
  );
}
