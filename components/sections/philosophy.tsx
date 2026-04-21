"use client";

import { motion } from "framer-motion";
import VideoSection from "@/components/effects/video-section";
import { staggerContainer, lineReveal, fadeUp } from "@/lib/animations";

export default function Philosophy() {
  return (
    <VideoSection
      videoSrc="https://videos.pexels.com/video-files/4761878/4761878-uhd_2560_1440_25fps.mp4"
      overlayColor="bg-[#1C3A2A]/65"
      fallbackColor="bg-[#1C3A2A]"
      minHeight="min-h-[700px]"
    >
      <div className="flex flex-col items-center justify-center text-center px-6 py-28">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-20 h-px bg-[#B8973A] mb-10 origin-left"
          style={{ transformOrigin: "center" }}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10"
        >
          {["From Soil", "to Table"].map((line) => (
            <motion.h2
              key={line}
              variants={lineReveal}
              className="font-cormorant text-[#F9F6F0] text-5xl md:text-7xl font-light leading-tight block"
            >
              {line}
            </motion.h2>
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl space-y-5"
        >
          <motion.p
            variants={fadeUp}
            className="font-jost text-[#F9F6F0]/90 text-base md:text-lg leading-relaxed"
          >
            Verdant was born from a single conviction: that the most extraordinary
            dining experience begins long before the plate reaches the table. Each
            morning, our foragers and farm partners deliver what the season offers —
            not what a menu demands.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="font-jost text-[#F9F6F0]/90 text-base md:text-lg leading-relaxed"
          >
            Chef Elara Voss builds every tasting menu around this truth. What arrives
            at your table is honest, alive, and unrepeatable — a conversation between
            land, season, and craft that exists only on this evening, in this room.
          </motion.p>
        </motion.div>
      </div>
    </VideoSection>
  );
}
