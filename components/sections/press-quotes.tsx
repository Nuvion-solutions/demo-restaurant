"use client";

import { motion } from "framer-motion";
import { staggerContainer, scaleReveal, fadeUp } from "@/lib/animations";

const quotes = [
  {
    quote:
      "Verdant is less a restaurant than a meditation on what it means to eat in this moment, in this season. Chef Voss has created something genuinely irreplaceable.",
    publication: "The New York Times",
    byline: "Pete Wells · ✩✩✩",
  },
  {
    quote:
      "The wild mushroom consommé alone is worth the pilgrimage. Verdant is quietly, confidently among the finest tables in the city.",
    publication: "Eater New York",
    byline: "Best New Restaurant · 2024",
  },
  {
    quote:
      "In a city of remarkable restaurants, Verdant manages to feel necessary. This is food that reminds you why you fell in love with dining in the first place.",
    publication: "New York Magazine",
    byline: "Grub Street · Critic's Pick",
  },
];

export default function PressQuotes() {
  return (
    <section className="bg-[#F2EDE4] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-4">
            As Told By Others
          </p>
          <h2 className="font-cormorant text-[#1A1A1A] text-5xl font-light">
            The Press
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-3 gap-10"
        >
          {quotes.map((q, i) => (
            <motion.div
              key={i}
              variants={scaleReveal}
              className="flex flex-col"
            >
              <div className="text-[#B8973A] font-cormorant text-5xl leading-none mb-4">
                &ldquo;
              </div>
              <blockquote className="font-cormorant italic text-[#3D3530] text-xl leading-relaxed flex-1">
                {q.quote}
              </blockquote>
              <div className="mt-8 pt-6 border-t border-[#E8E0D5]">
                <p className="font-cormorant text-[#1C3A2A] font-semibold text-base">
                  {q.publication}
                </p>
                <p className="font-jost text-[#7A6E65] text-xs tracking-wide mt-1">
                  {q.byline}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
