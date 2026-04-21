import type { Metadata } from "next";
import ReservationWidget from "@/components/ai/reservation-widget";

export const metadata: Metadata = {
  title: "Reservations — Verdant NYC",
  description:
    "Reserve your table at Verdant. Michelin-starred tasting menus in the West Village, New York.",
};

export default function ReservationsPage() {
  return (
    <main className="min-h-screen bg-[#F9F6F0] pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-4">
            ✦ Tables Available Tuesday – Sunday
          </p>
          <h1 className="font-cormorant text-[#1A1A1A] text-6xl md:text-7xl font-light">
            Reserve Your Evening
          </h1>
          <p className="font-jost text-[#7A6E65] text-base mt-6 max-w-lg mx-auto leading-relaxed">
            We welcome parties of two to eight in our main dining room. For
            larger celebrations, please inquire about our private dining room,
            which seats up to 24 guests.
          </p>
        </div>

        <ReservationWidget />

        <div className="mt-16 grid md:grid-cols-3 gap-8 border-t border-[#E8E0D5] pt-16">
          {[
            {
              label: "Hours",
              detail: "Tuesday – Sunday\n5:30 PM – 10:30 PM",
            },
            {
              label: "Location",
              detail: "47 Bank Street\nWest Village, NY 10014",
            },
            {
              label: "By Phone",
              detail: "(212) 555-0318\nreservations@verdantnyc.com",
            },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-jost text-xs tracking-[0.2em] text-[#B8973A] uppercase mb-2">
                {item.label}
              </p>
              <p className="font-cormorant text-[#3D3530] text-lg whitespace-pre-line">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
