"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp, scaleReveal } from "@/lib/animations";
import { CalendarCheck, Wine, Star } from "lucide-react";

const features = [
  {
    icon: CalendarCheck,
    title: "Smart Reservations",
    description:
      "Our AI reservation system learns your preferences over time — your usual table, your dietary needs, your favorite occasions. Every return visit feels like a homecoming.",
    link: "/reservations",
    linkLabel: "Reserve Your Evening",
  },
  {
    icon: Wine,
    title: "Personal Sommelier",
    description:
      "Describe your evening — the occasion, what you love, what intrigues you — and our digital sommelier will craft a menu journey and wine pairing that feels made for you.",
    link: "#menu-chat",
    linkLabel: "Discover Your Menu",
  },
  {
    icon: Star,
    title: "The Verdant Circle",
    description:
      "Our loyalty program remembers every visit. A complimentary cheese course on your anniversary. A chef's note after your birthday dinner. Details that transform guests into family.",
    link: "#loyalty",
    linkLabel: "Join the Circle",
  },
];

export default function AIFeatures() {
  return (
    <section className="bg-[#F2EDE4] py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-20"
        >
          <motion.p
            variants={fadeUp}
            className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-4"
          >
            Hospitality Reimagined
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant text-[#1A1A1A] text-5xl md:text-6xl font-light"
          >
            Dining, Reimagined by AI
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-jost text-[#7A6E65] text-base max-w-xl mx-auto mt-6 leading-relaxed"
          >
            Technology should feel invisible. At Verdant, it works quietly behind the
            scenes — so every guest feels known, every detail feels considered.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={scaleReveal}
                className="bg-[#F9F6F0] p-10 flex flex-col"
              >
                <div className="mb-6">
                  <Icon size={24} className="text-[#1C3A2A]" strokeWidth={1.5} />
                </div>
                <h3 className="font-cormorant text-[#1A1A1A] text-2xl font-medium mb-4">
                  {feature.title}
                </h3>
                <p className="font-jost text-[#7A6E65] text-sm leading-relaxed flex-1">
                  {feature.description}
                </p>
                <Link
                  href={feature.link}
                  className="font-jost text-xs tracking-[0.2em] text-[#1C3A2A] uppercase mt-8 inline-flex items-center gap-2 border-b border-[#1C3A2A] pb-0.5 w-fit hover:gap-4 transition-all duration-300"
                >
                  {feature.linkLabel}
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
