"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";
import CurtainReveal from "@/components/effects/curtain-reveal";

const images = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Beautifully plated tasting course",
    className: "col-span-2 row-span-2 aspect-square md:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
    alt: "Fresh herbs and vegetables",
    className: "col-span-1 aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
    alt: "Intimate restaurant interior",
    className: "col-span-1 aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=600&q=80",
    alt: "Chef plating a dish with precision",
    className: "col-span-1 aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
    alt: "Wine glasses on white tablecloth",
    className: "col-span-1 aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
    alt: "Artistic dessert presentation",
    className: "col-span-2 aspect-[2/1]",
  },
];

export default function Gallery() {
  return (
    <section className="bg-[#F9F6F0] py-28 px-6">
      <div className="max-w-6xl mx-auto">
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
            The Experience
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant text-[#1A1A1A] text-5xl md:text-6xl font-light"
          >
            A Study in Beauty
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <CurtainReveal
              key={img.src}
              delay={i * 0.1}
              className={`overflow-hidden ${img.className}`}
            >
              <div className="relative w-full h-full min-h-[200px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </CurtainReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
