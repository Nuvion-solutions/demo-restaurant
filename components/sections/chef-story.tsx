"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import VideoSection from "@/components/effects/video-section";
import { staggerContainer, lineReveal, fadeUp } from "@/lib/animations";

export default function ChefStory() {
  return (
    <VideoSection
      videoSrc="https://videos.pexels.com/video-files/3209211/3209211-uhd_2560_1440_25fps.mp4"
      overlayColor="bg-[#1A1A1A]/60"
      fallbackColor="bg-[#1A1A1A]"
      minHeight="min-h-[680px]"
    >
      <div className="flex flex-col items-center justify-center text-center px-6 py-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-8"
        >
          In the Kitchen
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10"
        >
          {["Chef Elara Voss"].map((line) => (
            <motion.h2
              key={line}
              variants={lineReveal}
              className="font-cormorant text-[#F9F6F0] text-5xl md:text-7xl font-light"
            >
              {line}
            </motion.h2>
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-xl space-y-4"
        >
          <motion.p
            variants={fadeUp}
            className="font-jost text-[#F9F6F0]/85 text-base md:text-lg leading-relaxed"
          >
            James Beard Award nominee and the visionary behind Verdant, Chef Voss spent
            a decade cooking at two- and three-star restaurants across France and
            Denmark before returning to New York with a singular mission: to tell the
            story of American terroir without apology.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="font-jost text-[#F9F6F0]/85 text-base md:text-lg leading-relaxed"
          >
            Her menus change not seasonally, but daily — a discipline born from deep
            respect for what the land offers and an unwillingness to force anything
            before its time.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12"
        >
          <Link
            href="/about"
            className="font-jost text-sm tracking-[0.2em] text-[#F9F6F0] uppercase inline-flex items-center gap-3 border-b border-[#F9F6F0]/50 pb-1 hover:border-[#F9F6F0] transition-colors duration-300"
          >
            Learn Her Story
          </Link>
        </motion.div>
      </div>
    </VideoSection>
  );
}
