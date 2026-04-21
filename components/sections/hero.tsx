"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import VideoSection from "@/components/effects/video-section";
import { staggerContainer, lineReveal, fadeIn } from "@/lib/animations";

export default function Hero() {
  return (
    <>
      <VideoSection
        videoSrc="https://videos.pexels.com/video-files/3776085/3776085-uhd_2560_1440_25fps.mp4"
        overlayColor="bg-[#1C3A2A]/55"
        fallbackColor="bg-[#1C3A2A]"
        minHeight="min-h-screen"
        className="flex flex-col"
      >
        <div className="flex flex-col items-center justify-center flex-1 px-6 text-center pt-20 pb-24 min-h-screen">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-10"
          >
            <span className="font-jost text-[#B8973A] text-xs tracking-[0.35em] uppercase">
              ✦ Michelin Starred · West Village, New York
            </span>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="overflow-hidden"
          >
            {["Where Every", "Season Tells", "a Story."].map((line) => (
              <motion.h1
                key={line}
                variants={lineReveal}
                className="font-cormorant text-[#F9F6F0] text-6xl md:text-8xl lg:text-9xl font-light leading-[1.05] block"
              >
                {line}
              </motion.h1>
            ))}
          </motion.div>

          <motion.p
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
            className="font-jost text-[#F9F6F0]/80 text-base md:text-lg mt-8 max-w-md tracking-wide"
          >
            Modern American tasting menus inspired by the Hudson Valley.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-12"
          >
            <Link
              href="/reservations"
              className="font-jost text-sm tracking-[0.2em] uppercase px-10 py-4 bg-[#F9F6F0] text-[#1C3A2A] hover:bg-white transition-colors duration-300"
            >
              Reserve Your Evening
            </Link>
            <Link
              href="/menu"
              className="font-jost text-sm tracking-[0.2em] uppercase px-10 py-4 border border-[#F9F6F0] text-[#F9F6F0] hover:bg-[#F9F6F0]/10 transition-colors duration-300"
            >
              View the Menu
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="font-jost text-[#F9F6F0]/40 text-xs tracking-[0.2em] uppercase">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-px h-10 bg-[#F9F6F0]/30"
            />
          </motion.div>
        </div>
      </VideoSection>

      <div className="bg-[#F9F6F0] py-5 px-6 border-b border-[#E8E0D5]">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6 md:gap-12">
          {[
            "Tue–Sun 5:30 PM",
            "West Village, NYC",
            "(212) 555-0318",
            "Reservations Recommended",
          ].map((item) => (
            <span
              key={item}
              className="font-jost text-xs tracking-[0.2em] text-[#7A6E65] uppercase"
            >
              ✦ {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
