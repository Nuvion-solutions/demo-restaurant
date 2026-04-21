import type { Metadata } from "next";
import Link from "next/link";
import VideoSection from "@/components/effects/video-section";

export const metadata: Metadata = {
  title: "About — Verdant NYC",
  description:
    "The story of Verdant and Chef Elara Voss — a James Beard nominated chef bringing the Hudson Valley to the West Village.",
};

export default function AboutPage() {
  return (
    <main>
      <VideoSection
        videoSrc="https://videos.pexels.com/video-files/3209211/3209211-uhd_2560_1440_25fps.mp4"
        overlayColor="bg-[#1A1A1A]/60"
        fallbackColor="bg-[#1A1A1A]"
        minHeight="min-h-[65vh]"
      >
        <div className="flex flex-col items-center justify-center text-center px-6 min-h-[65vh] pt-20">
          <p className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-6">
            The Story
          </p>
          <h1 className="font-cormorant text-[#F9F6F0] text-6xl md:text-8xl font-light">
            Chef Elara Voss
          </h1>
          <p className="font-cormorant italic text-[#F9F6F0]/70 text-xl mt-4">
            James Beard Award Nominee · Verdant, New York
          </p>
        </div>
      </VideoSection>

      <section className="bg-[#F9F6F0] py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="space-y-8 font-jost text-[#3D3530] text-base leading-relaxed">
            <p className="font-cormorant italic text-[#1C3A2A] text-2xl leading-snug">
              &ldquo;Cooking is the most honest form of hospitality. You cannot fake a great meal. Either the carrot was grown with love and picked at the right moment, or it wasn&apos;t.&rdquo;
            </p>
            <p>
              Chef Elara Voss grew up in Vermont, where her family kept a kitchen
              garden year-round — her first and most formative culinary education.
              She studied at the Culinary Institute of America before spending a decade
              in Europe: two years at a three-star restaurant in Lyon, then four years
              in Copenhagen during the peak of the New Nordic movement, then two more
              in the Basque Country absorbing what fire and restraint can do together.
            </p>
            <p>
              She returned to New York in 2019 with a singular conviction: that
              American ingredients — the Hudson Valley, the Finger Lakes, the Long
              Island Sound — deserved the same reverence and technique that European
              kitchens had long given their own terroir. Verdant opened in February
              2021 and received its Michelin star in its first year of eligibility.
            </p>
            <p>
              Her philosophy is deceptively simple: source the finest ingredients,
              apply technique that serves rather than obscures, and trust the diner
              to experience what is real. The menu changes not seasonally but daily —
              a discipline that keeps both the kitchen and the guest alert to what
              the land is offering right now.
            </p>
            <p>
              Chef Voss was named a James Beard Award finalist for Best Chef: New
              York City in 2023 and 2024. She lives in the West Village with her
              partner and their two cats, both named after cheeses.
            </p>
          </div>

          <div className="mt-16 border-t border-[#E8E0D5] pt-14">
            <h2 className="font-cormorant text-[#1A1A1A] text-3xl font-light mb-8">
              The Restaurant
            </h2>
            <div className="space-y-5 font-jost text-[#7A6E65] text-sm leading-relaxed">
              <p>
                Verdant occupies a townhouse on Bank Street in the West Village —
                a neighborhood that, in its slower pace and human scale, suits
                the restaurant&apos;s temperament perfectly. The dining room seats 42
                guests across two floors, with a private dining room on the lower
                level that opens onto a small courtyard garden.
              </p>
              <p>
                The interior was designed by architect Mira Osei, who worked with
                Chef Voss to create a space that feels like a living extension of
                the kitchen&apos;s values: natural materials, warm light, no surface
                that wasn&apos;t chosen with care. The walls are linen. The tables are
                quarter-sawn white oak. The silverware is heavy, because life is
                short and dinner deserves weight.
              </p>
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/reservations"
              className="font-jost text-sm tracking-[0.2em] uppercase px-12 py-4 bg-[#1C3A2A] text-[#F9F6F0] hover:bg-[#2D5A40] transition-colors duration-300 inline-block"
            >
              Reserve Your Evening
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
