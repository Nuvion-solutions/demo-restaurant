import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Press — Verdant NYC",
  description:
    "Press coverage and accolades for Verdant — Michelin One Star, NYT 3 Stars, and Eater NY Best New Restaurant.",
};

const pressItems = [
  {
    publication: "The New York Times",
    byline: "Pete Wells · ✩✩✩",
    date: "March 2024",
    headline: "At Verdant, Patience Becomes a Form of Genius",
    excerpt:
      "Verdant is less a restaurant than a meditation on what it means to eat in this moment, in this season. Chef Voss has created something genuinely irreplaceable — a kitchen that knows exactly what it is and refuses to be otherwise. The mushroom consommé should be illegal. The duck breast will rearrange your sense of what duck can be.",
  },
  {
    publication: "Eater New York",
    byline: "Best New Restaurant · 2024",
    date: "January 2024",
    headline: "The Best Restaurants That Opened in New York City This Year",
    excerpt:
      "The wild mushroom consommé alone is worth the pilgrimage to Bank Street. But every course at Verdant — from the devastatingly simple amuse-bouche to the bergamot dessert that closes the evening like a quiet chord — justifies the pilgrimage. This is quietly, confidently one of the finest tables in the city.",
  },
  {
    publication: "New York Magazine / Grub Street",
    byline: "Critic's Pick · 2024",
    date: "May 2024",
    headline: "Verdant Is the Restaurant You Need Right Now",
    excerpt:
      "In a city of remarkable restaurants, Verdant manages to feel necessary. This is food that reminds you why you fell in love with dining in the first place. Chef Voss has a gift for making technique invisible — the craft is there, obviously, but what you taste is the carrot, the beet, the shaved truffle. The experience of eating here is one of being cared for.",
  },
  {
    publication: "The New Yorker",
    byline: "Tables for Two",
    date: "October 2023",
    headline: "Where to Eat This Fall",
    excerpt:
      "The halibut at Verdant is a lesson in restraint: the fish is impeccable, the sunchoke purée is silken and nutty, and the clam nage is haunting in a way that makes you think about the sea for days afterward. Chef Voss's cooking asks nothing of you except attention. That turns out to be enough.",
  },
  {
    publication: "Food & Wine",
    byline: "Best New Chefs",
    date: "August 2023",
    headline: "Elara Voss Named One of America's Best New Chefs",
    excerpt:
      "There is a stillness to Elara Voss's cooking that is increasingly rare. She is not chasing trends or trying to startle. She is trying to make you taste a leek — really taste it, understand what it is, feel grateful for it. Somehow, she succeeds every time.",
  },
];

const awards = [
  { icon: "✦", name: "Michelin One Star", year: "2022 – Present" },
  { icon: "✦", name: "New York Times ✩✩✩", year: "2024" },
  { icon: "✦", name: "Eater NY Best New Restaurant", year: "2024" },
  { icon: "✦", name: "James Beard Semifinalist", year: "2023, 2024" },
  { icon: "✦", name: "Food & Wine Best New Chef", year: "2023" },
  { icon: "✦", name: "New York Magazine Critics Pick", year: "2023, 2024" },
];

export default function PressPage() {
  return (
    <main className="min-h-screen bg-[#F9F6F0] pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <p className="font-jost text-xs tracking-[0.3em] text-[#B8973A] uppercase mb-4">
            Recognition
          </p>
          <h1 className="font-cormorant text-[#1A1A1A] text-6xl md:text-7xl font-light">
            Press & Awards
          </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-24">
          {awards.map((a) => (
            <div key={a.name} className="text-center p-6 border border-[#E8E0D5]">
              <span className="font-jost text-[#B8973A] text-xs">{a.icon}</span>
              <p className="font-cormorant text-[#1C3A2A] text-lg font-medium mt-2">
                {a.name}
              </p>
              <p className="font-jost text-[#7A6E65] text-xs mt-1">{a.year}</p>
            </div>
          ))}
        </div>

        <div className="space-y-14">
          {pressItems.map((item) => (
            <div key={item.headline} className="border-t border-[#E8E0D5] pt-12">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <p className="font-cormorant text-[#1C3A2A] text-xl font-semibold">
                    {item.publication}
                  </p>
                  <p className="font-jost text-[#7A6E65] text-xs tracking-wide mt-0.5">
                    {item.byline}
                  </p>
                </div>
                <span className="font-jost text-[#7A6E65] text-xs">{item.date}</span>
              </div>
              <h3 className="font-cormorant text-[#1A1A1A] text-2xl font-light mb-4">
                {item.headline}
              </h3>
              <blockquote className="font-cormorant italic text-[#3D3530] text-lg leading-relaxed">
                &ldquo;{item.excerpt}&rdquo;
              </blockquote>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-[#F2EDE4] border border-[#E8E0D5] text-center">
          <p className="font-jost text-xs tracking-[0.2em] text-[#7A6E65] uppercase mb-3">
            Press Inquiries
          </p>
          <p className="font-cormorant text-[#3D3530] text-lg mb-4">
            For press and media inquiries, please contact our team directly.
          </p>
          <a
            href="mailto:press@verdantnyc.com"
            className="font-jost text-sm text-[#1C3A2A] tracking-wide hover:text-[#2D5A40] transition-colors"
          >
            press@verdantnyc.com
          </a>
        </div>
      </div>
    </main>
  );
}
