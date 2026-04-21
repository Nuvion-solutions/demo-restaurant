import type { Metadata } from "next";
import Link from "next/link";
import VideoSection from "@/components/effects/video-section";

export const metadata: Metadata = {
  title: "Private Dining — Verdant NYC",
  description:
    "Host your most memorable evening at Verdant. Private dining room for up to 24 guests in the West Village.",
};

const features = [
  {
    title: "Bespoke Menus",
    description:
      "Chef Voss designs an exclusive menu for every private dining event — not adapted from the main menu, but composed specifically for your occasion and your guests.",
  },
  {
    title: "Dedicated Service",
    description:
      "A private server and sommelier are assigned exclusively to your party for the evening, ensuring every detail of the experience is attended to with unhurried care.",
  },
  {
    title: "Intimate Setting",
    description:
      "Our private dining room is a world apart from the main floor — quieter, more intimate, with its own entrance and views of the courtyard garden.",
  },
  {
    title: "Capacity",
    description:
      "The room comfortably seats up to 24 guests for a dinner, or up to 35 for a standing reception. A private bar is available upon request.",
  },
];

export default function PrivateDiningPage() {
  return (
    <main>
      <VideoSection
        videoSrc="https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4"
        overlayColor="bg-[#1C3A2A]/65"
        fallbackColor="bg-[#1C3A2A]"
        minHeight="min-h-[70vh]"
      >
        <div className="flex flex-col items-center justify-center text-center px-6 min-h-[70vh] pt-20">
          <p className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-6">
            Private Dining
          </p>
          <h1 className="font-cormorant text-[#F9F6F0] text-6xl md:text-8xl font-light leading-tight">
            An Evening<br />All Your Own
          </h1>
          <p className="font-cormorant italic text-[#F9F6F0]/80 text-xl mt-6 max-w-lg">
            Verdant&apos;s private dining room — where the most important evenings become unforgettable ones.
          </p>
        </div>
      </VideoSection>

      <section className="bg-[#F9F6F0] py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {features.map((f) => (
              <div key={f.title}>
                <h3 className="font-cormorant text-[#1C3A2A] text-2xl font-medium mb-3">
                  {f.title}
                </h3>
                <p className="font-jost text-[#7A6E65] text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#E8E0D5] pt-16">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-cormorant text-[#1A1A1A] text-4xl font-light mb-6">
                Inquire About Your Occasion
              </h2>
              <p className="font-jost text-[#7A6E65] text-sm leading-relaxed mb-10">
                Our events team responds to all inquiries within 24 hours. Please share the
                nature of your occasion, your anticipated guest count, and any dates you have
                in mind — we will take it from there.
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:reservations@verdantnyc.com?subject=Private Dining Inquiry"
                  className="font-jost text-sm tracking-[0.2em] uppercase px-12 py-4 bg-[#1C3A2A] text-[#F9F6F0] hover:bg-[#2D5A40] transition-colors duration-300 inline-block w-full md:w-auto"
                >
                  Email Our Events Team
                </a>
                <p className="font-jost text-xs text-[#7A6E65]">
                  Or call (212) 555-0318 and ask for Private Dining
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
