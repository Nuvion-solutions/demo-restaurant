"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import VideoSection from "@/components/effects/video-section";
import { staggerContainer, lineReveal, fadeUp } from "@/lib/animations";

export default function PrivateDiningCTA() {
  return (
    <VideoSection
      videoSrc="https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4"
      overlayColor="bg-[#1C3A2A]/70"
      fallbackColor="bg-[#1C3A2A]"
      minHeight="min-h-[600px]"
    >
      <div className="flex flex-col items-center justify-center text-center px-6 py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-8"
        >
          {["Host Your Most", "Memorable Evening"].map((line) => (
            <motion.h2
              key={line}
              variants={lineReveal}
              className="font-cormorant text-[#F9F6F0] text-5xl md:text-7xl font-light leading-tight block"
            >
              {line}
            </motion.h2>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-jost text-[#F9F6F0]/85 text-base md:text-lg max-w-lg mb-12 leading-relaxed"
        >
          Verdant&apos;s private dining room seats up to 24 guests. Corporate
          celebrations, milestone birthdays, intimate proposals — every occasion
          receives a bespoke menu and the undivided attention of our team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Link
            href="/private-dining"
            className="font-jost text-sm tracking-[0.2em] uppercase px-10 py-4 bg-[#F9F6F0] text-[#1C3A2A] hover:bg-white transition-colors duration-300 inline-block"
          >
            Inquire About Private Dining
          </Link>
        </motion.div>
      </div>
    </VideoSection>
  );
}
