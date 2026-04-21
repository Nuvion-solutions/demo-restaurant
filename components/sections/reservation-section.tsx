"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import ReservationWidget from "@/components/ai/reservation-widget";

export default function ReservationSection() {
  return (
    <section id="reservations" className="bg-[#F9F6F0] py-28 px-6">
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
            Join Us
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant text-[#1A1A1A] text-5xl md:text-6xl font-light"
          >
            Reserve Your Evening
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-jost text-[#7A6E65] text-base mt-6 max-w-lg mx-auto leading-relaxed"
          >
            Tables at Verdant are held by reservation. We welcome parties of two to
            eight in our main dining room, with larger groups invited to inquire about
            private dining.
          </motion.p>
        </motion.div>

        <ReservationWidget />
      </div>
    </section>
  );
}
