"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/private-dining", label: "Private Dining" },
  { href: "/press", label: "Press" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#F9F6F0] shadow-sm"
            : "bg-transparent"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          <Link href="/" className="flex-shrink-0">
            <span
              className={`font-cormorant text-2xl tracking-[0.3em] uppercase font-medium transition-colors duration-500 ${
                scrolled ? "text-[#1C3A2A]" : "text-[#F9F6F0]"
              }`}
            >
              Verdant
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-jost text-sm tracking-[0.15em] uppercase transition-colors duration-500 ${
                  scrolled
                    ? "text-[#3D3530] hover:text-[#1C3A2A]"
                    : "text-[#F9F6F0]/80 hover:text-[#F9F6F0]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reservations"
              className={`font-jost text-sm tracking-[0.15em] uppercase px-6 py-2.5 border transition-all duration-500 ${
                scrolled
                  ? "border-[#1C3A2A] text-[#F9F6F0] bg-[#1C3A2A] hover:bg-[#2D5A40]"
                  : "border-[#F9F6F0] text-[#F9F6F0] hover:bg-[#F9F6F0]/10"
              }`}
            >
              Reserve
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className={`md:hidden p-2 transition-colors ${
              scrolled ? "text-[#1C3A2A]" : "text-[#F9F6F0]"
            }`}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[#F9F6F0] flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 text-[#1C3A2A] p-2"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-cormorant text-4xl text-[#1C3A2A] tracking-wide"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 + 0.1 }}
              >
                <Link
                  href="/reservations"
                  onClick={() => setMobileOpen(false)}
                  className="font-jost text-sm tracking-[0.2em] uppercase px-10 py-4 bg-[#1C3A2A] text-[#F9F6F0] mt-4 inline-block"
                >
                  Reserve Your Evening
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
