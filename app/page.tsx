import BotanicalParallax from "@/components/effects/botanical-parallax";
import Hero from "@/components/sections/hero";
import AccoladesBar from "@/components/sections/accolades-bar";
import Philosophy from "@/components/sections/philosophy";
import MenuPreview from "@/components/sections/menu-preview";
import AIFeatures from "@/components/sections/ai-features";
import ReservationSection from "@/components/sections/reservation-section";
import ChefStory from "@/components/sections/chef-story";
import MenuChatSection from "@/components/sections/menu-chat-section";
import Gallery from "@/components/sections/gallery";
import PrivateDiningCTA from "@/components/sections/private-dining-cta";
import LoyaltySection from "@/components/sections/loyalty-section";
import PressQuotes from "@/components/sections/press-quotes";

export default function Home() {
  return (
    <main className="relative">
      <BotanicalParallax />
      <Hero />
      <AccoladesBar />
      <Philosophy />
      <MenuPreview />
      <AIFeatures />
      <ReservationSection />
      <ChefStory />
      <MenuChatSection />
      <Gallery />
      <PrivateDiningCTA />
      <LoyaltySection />
      <PressQuotes />
    </main>
  );
}
