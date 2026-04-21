import type { Metadata } from "next";
import Link from "next/link";
import VideoSection from "@/components/effects/video-section";
import { tastingMenu, tastingMenuPrices, winePhilosophy, dietaryNote } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Menu — Verdant NYC",
  description:
    "Chef Elara Voss's seasonal tasting menus, inspired by the Hudson Valley. Seven courses of modern American cuisine.",
};

export default function MenuPage() {
  return (
    <main>
      <VideoSection
        videoSrc="https://videos.pexels.com/video-files/4253925/4253925-uhd_2560_1440_25fps.mp4"
        overlayColor="bg-[#1C3A2A]/60"
        fallbackColor="bg-[#1C3A2A]"
        minHeight="min-h-[60vh]"
      >
        <div className="flex flex-col items-center justify-center text-center px-6 min-h-[60vh] pt-20">
          <p className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-6">
            ✦ Michelin One Star
          </p>
          <h1 className="font-cormorant text-[#F9F6F0] text-6xl md:text-8xl font-light">
            Our Menu
          </h1>
          <p className="font-cormorant italic text-[#F9F6F0]/80 text-xl mt-4">
            Seasonal · Farm-to-Table · Tasting Menu
          </p>
        </div>
      </VideoSection>

      <section className="bg-[#F9F6F0] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-20">
            <p className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-4">
              Tasting Menus
            </p>
            <div className="flex flex-wrap justify-center gap-10 mt-6">
              <div className="text-center">
                <p className="font-cormorant text-[#3D3530] text-lg">Five Courses</p>
                <p className="font-jost text-[#B8973A] text-sm mt-1">{tastingMenuPrices.fiveCourse}</p>
              </div>
              <div className="w-px bg-[#E8E0D5] hidden md:block" />
              <div className="text-center">
                <p className="font-cormorant text-[#3D3530] text-lg">Seven Courses</p>
                <p className="font-jost text-[#B8973A] text-sm mt-1">{tastingMenuPrices.sevenCourse}</p>
              </div>
              <div className="w-px bg-[#E8E0D5] hidden md:block" />
              <div className="text-center">
                <p className="font-cormorant text-[#3D3530] text-lg">Wine Pairing</p>
                <p className="font-jost text-[#B8973A] text-sm mt-1">{tastingMenuPrices.winePairing}</p>
              </div>
            </div>
          </div>

          {tastingMenu.map((section) => (
            <div key={section.course} className="mb-14">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-cormorant italic text-[#B8973A] text-sm">
                  {section.label}
                </span>
                <div className="flex-1 h-px bg-[#E8E0D5]" />
                <span className="font-jost text-xs tracking-[0.2em] text-[#7A6E65] uppercase">
                  {section.course}
                </span>
              </div>
              <div className="space-y-6">
                {section.items.map((item) => (
                  <div key={item.name} className="group">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-cormorant text-[#1A1A1A] text-2xl font-medium group-hover:text-[#1C3A2A] transition-colors">
                        {item.name}
                      </h3>
                      {item.price && (
                        <span className="font-jost text-sm text-[#B8973A] whitespace-nowrap mt-1">
                          {item.price}
                        </span>
                      )}
                    </div>
                    <p className="font-jost text-[#7A6E65] text-sm leading-relaxed mt-1">
                      {item.description}
                    </p>
                    {item.note && (
                      <p className="font-cormorant italic text-[#B8973A] text-sm mt-1">
                        {item.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="border-t border-[#E8E0D5] pt-16 mt-16">
            <h2 className="font-cormorant text-[#1A1A1A] text-4xl font-light mb-6">
              {winePhilosophy.heading}
            </h2>
            <p className="font-jost text-[#7A6E65] text-sm leading-relaxed mb-4">
              {winePhilosophy.body}
            </p>
            <p className="font-cormorant italic text-[#3D3530] text-lg leading-relaxed">
              {winePhilosophy.highlight}
            </p>
          </div>

          <div className="mt-14 p-8 bg-[#F2EDE4] border border-[#E8E0D5]">
            <p className="font-jost text-xs tracking-[0.2em] text-[#B8973A] uppercase mb-3">
              Dietary & Allergies
            </p>
            <p className="font-jost text-[#7A6E65] text-sm leading-relaxed">{dietaryNote}</p>
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/reservations"
              className="font-jost text-sm tracking-[0.2em] uppercase px-12 py-4 bg-[#1C3A2A] text-[#F9F6F0] hover:bg-[#2D5A40] transition-colors duration-300 inline-block"
            >
              Reserve Your Table
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
