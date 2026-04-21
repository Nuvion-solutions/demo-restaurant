"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeIn } from "@/lib/animations";

const accolades = [
  { icon: "✦", label: "Michelin One Star" },
  { icon: "✦", label: "New York Times ✩✩✩" },
  { icon: "✦", label: "Eater NY Best New Restaurant" },
  { icon: "✦", label: "James Beard Nominated" },
];

export default function AccoladesBar() {
  return (
    <section className="bg-[#F9F6F0] py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-14"
        >
          {accolades.map((a, i) => (
            <motion.div
              key={a.label}
              variants={fadeIn}
              className="flex items-center gap-3"
            >
              {i > 0 && (
                <span className="hidden md:block w-px h-5 bg-[#E8E0D5]" />
              )}
              <span className="font-jost text-xs tracking-[0.25em] text-[#B8973A] uppercase">
                {a.icon}
              </span>
              <span className="font-cormorant italic text-[#3D3530] text-lg tracking-wide">
                {a.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
