"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp, lineReveal } from "@/lib/animations";

const previewCourses = [
  {
    course: "I",
    name: "Hudson Valley Beet",
    description: "Golden beet · chèvre · pistou · nasturtium",
  },
  {
    course: "II",
    name: "Wild Mushroom Consommé",
    description: "Foraged mushroom broth · porcini cloud · black truffle",
  },
  {
    course: "III",
    name: "Hand-Cut Tagliatelle",
    description: "Brown butter · Parmesan fonduta · summer truffle",
  },
  {
    course: "IV",
    name: "Atlantic Halibut",
    description: "Sunchoke purée · caramelized leek · clam nage",
  },
  {
    course: "V",
    name: "Dry-Aged Duck Breast",
    description: "Black cherry · roasted roots · smoked jus",
  },
  {
    course: "VI",
    name: "Chocolate & Bergamot",
    description: "Valrhona ganache · bergamot curd · honeycomb",
  },
];

export default function MenuPreview() {
  return (
    <section className="bg-[#F9F6F0] py-28 px-6">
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
            Seven Courses · $195 per guest
          </motion.p>
          <motion.h2
            variants={lineReveal}
            className="font-cormorant text-[#1A1A1A] text-5xl md:text-6xl font-light"
          >
            This Season&apos;s Menu
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="w-12 h-px bg-[#E8E0D5] mx-auto mt-8"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-0"
        >
          {previewCourses.map((item, i) => (
            <motion.div
              key={item.name}
              variants={fadeUp}
              className="group flex items-start gap-8 py-8 border-b border-[#E8E0D5] last:border-0"
            >
              <span className="font-cormorant italic text-[#B8973A] text-xl w-6 flex-shrink-0 mt-1">
                {item.course}
              </span>
              <div>
                <h3 className="font-cormorant text-[#1A1A1A] text-2xl font-medium group-hover:text-[#1C3A2A] transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="font-jost text-[#7A6E65] text-sm tracking-wide mt-1">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <Link
            href="/menu"
            className="font-jost text-sm tracking-[0.2em] text-[#1C3A2A] uppercase inline-flex items-center gap-3 hover:gap-5 transition-all duration-300 border-b border-[#1C3A2A] pb-1"
          >
            Explore the Full Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
