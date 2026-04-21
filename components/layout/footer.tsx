import Link from "next/link";
import { Share2, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1C3A2A] text-[#F9F6F0] py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <h2 className="font-cormorant text-4xl tracking-[0.4em] uppercase font-medium text-[#F9F6F0]">
            Verdant
          </h2>
          <p className="font-cormorant italic text-[#F9F6F0]/70 text-lg mt-2 tracking-wide">
            Where Every Season Tells a Story
          </p>
        </div>

        <div className="w-16 h-px bg-[#B8973A] mx-auto mb-10" />

        <div className="text-[#F9F6F0]/60 font-jost text-sm space-y-1 mb-10">
          <p>47 Bank Street, West Village, New York, NY 10014</p>
          <p>(212) 555-0318 · reservations@verdantnyc.com</p>
          <p>Tuesday – Sunday · 5:30 PM – 10:30 PM</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10">
          {[
            { href: "/menu", label: "Menu" },
            { href: "/reservations", label: "Reservations" },
            { href: "/private-dining", label: "Private Dining" },
            { href: "/press", label: "Press" },
            { href: "#", label: "Gift Cards" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-jost text-xs tracking-[0.2em] uppercase text-[#F9F6F0]/60 hover:text-[#F9F6F0] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex justify-center gap-6 mb-12">
          <a
            href="#"
            aria-label="Instagram"
            className="text-[#F9F6F0]/50 hover:text-[#F9F6F0] transition-colors"
          >
            <Share2 size={18} />
          </a>
          <a
            href="#"
            aria-label="Website"
            className="text-[#F9F6F0]/50 hover:text-[#F9F6F0] transition-colors"
          >
            <Globe size={18} />
          </a>
        </div>

        <div className="border-t border-[#F9F6F0]/10 pt-8 space-y-2">
          <a
            href="https://nuvion-solutions.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block font-jost text-xs text-[#F9F6F0]/30 hover:text-[#F9F6F0]/50 transition-colors tracking-wider"
          >
            Powered by Nuvion Solutions AI
          </a>
          <p className="font-jost text-xs text-[#F9F6F0]/20">
            This is a demo site built for portfolio purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
