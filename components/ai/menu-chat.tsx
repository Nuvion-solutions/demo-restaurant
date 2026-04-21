"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";
import { FernLeaf } from "@/components/effects/botanical-svgs";

interface Message {
  role: "ai" | "user";
  content: string;
}

const openingMessage: Message = {
  role: "ai",
  content:
    "Good evening. I'm delighted to help craft your Verdant experience. What brings you in this evening — and are there any ingredients you love, or anything you'd prefer we avoid?",
};

const suggestions = [
  "It's our anniversary",
  "I'm vegetarian",
  "First time visiting",
  "We're wine-focused",
  "Gluten-free dining",
  "A birthday celebration",
  "Business dinner",
  "Bringing a child",
];

function getAIResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (lower.includes("anniversary") || lower.includes("romantic")) {
    return "How lovely — congratulations on your anniversary. For an evening like this, I would suggest our full seven-course tasting menu. It unfolds at a leisurely pace, giving you time to linger over each course together. I'd begin with our oyster and caviar first course, then the hand-cut tagliatelle — it's Chef Voss's most romantic dish, a study in simplicity and richness. Our sommelier, Marcus, will pair a glass of Roederer Champagne on arrival, followed by wines that trace from Burgundy to the Finger Lakes. We'll have something unexpected from the kitchen waiting at your table — a small acknowledgment of the evening's meaning. Shall I hold the garden room table for you?";
  }

  if (lower.includes("vegetarian") || lower.includes("vegan")) {
    return "Wonderful — Chef Voss is deeply committed to her vegetable cookery, and many guests tell us the vegetarian journey is the most surprising. Our mushroom consommé is legendary: a deep, forest-dark broth with a cloud of porcini foam and shaved black truffle. The hand-cut tagliatelle with brown butter and summer truffle is entirely vegetarian and absolutely transcendent. For the main, the roasted root vegetable composition with smoked walnut cream is Chef's current pride. We also offer a fully plant-based progression if you'd prefer — simply note this when you reserve and our kitchen will compose something extraordinary. Any other preferences I should note?";
  }

  if (lower.includes("gluten")) {
    return "You are in excellent hands. Verdant's kitchen is experienced in accommodating gluten-free guests without any compromise to the experience. Your server will confirm each course with our kitchen team, and Chef Voss substitutes thoughtfully — never obviously. The oyster course, the mushroom consommé, the halibut, and the duck are all naturally gluten-free in their current form. Our desserts include a pavlova that is naturally gluten-free and genuinely stunning. Please note your requirement when reserving so our team is prepared from the moment you arrive.";
  }

  if (lower.includes("birthday")) {
    return "A birthday at Verdant is always a pleasure to host. I'll ensure the kitchen knows — Chef Voss typically sends a small surprise mid-meal, and we'll arrange something beautiful for dessert as well. For birthdays, I particularly recommend our seven-course menu: it gives the evening a sense of occasion, of one course following another like chapters in a story. If the guest of honor has a favorite ingredient or a food they've always wanted to try, do tell me — we'll see what we can work in. What's the celebration for, and how many guests will be joining?";
  }

  if (lower.includes("business") || lower.includes("corporate")) {
    return "Verdant is an excellent choice for a business dinner. Our garden room has a table that offers pleasant privacy without isolation — ideal for conversation. I'd suggest the five-course menu for a business evening: it's substantial and impressive without feeling indulgent, and it concludes at a reasonable hour. Our sommelier can suggest a bottle of aged Burgundy or a natural white from the Loire to accompany — wines that invite discussion without demanding attention. Shall I note a quieter table preference on the reservation?";
  }

  if (lower.includes("first") || lower.includes("first visit") || lower.includes("first time")) {
    return "Welcome — we're so glad you're joining us. For a first visit to Verdant, I'd suggest arriving five minutes early to settle in over a cocktail before your table. The seven-course tasting menu is the fullest expression of what we do, but the five-course is equally complete if you prefer a slightly shorter evening. Your server will walk you through the philosophy behind each course as it arrives — there's a story to every dish. Don't hesitate to ask questions; Chef Voss loves curious guests. Is there anything specific you're hoping to experience this evening?";
  }

  if (lower.includes("wine") || lower.includes("sommelier") || lower.includes("natural wine")) {
    return "You'll be delighted. Our wine program is curated by sommelier Marcus Chen — 400 selections spanning classic Burgundy and Bordeaux, the natural wine movement (pétillant-naturels, skin-contact whites, minimal-intervention reds), and the best of the Finger Lakes, which Marcus considers among the most exciting wine regions in the world right now. I'd recommend adding the wine pairing to your tasting menu: Marcus selects eight to nine pours that trace the meal from aperitif to dessert. If you'd rather explore independently, he's always available to pull something from the cellar. Do you have a favorite region or producer? I'll let him know in advance.";
  }

  if (lower.includes("large group") || lower.includes("party") || lower.includes("group")) {
    return "For larger parties, our private dining room is an exceptional option. It seats up to 24 guests in its own intimate space, with a bespoke menu designed specifically for your group and the full attention of a dedicated server. Chef Voss often creates a signature dish exclusively for private dining guests. I'd encourage you to reach out through our private dining inquiry form, and our events team will be in touch within 24 hours to begin planning. How many guests are you expecting?";
  }

  if (lower.includes("child") || lower.includes("kid") || lower.includes("children")) {
    return "We welcome younger guests at Verdant with warmth. Our tasting menu is designed for adults, but we offer a thoughtfully composed à la carte bar menu that works beautifully for children — a pasta, a simple roasted chicken, a seasonal vegetable dish. For a family visit, we typically seat you a touch earlier — around 5:30 or 6:00 PM — when the room is quieter and the pace more relaxed. Please let us know when reserving and we'll prepare accordingly. How old are the little ones? That will help us tailor the suggestion.";
  }

  return "Thank you for sharing that. Every evening at Verdant is shaped around exactly this kind of detail. I'd suggest beginning with our current seasonal tasting menu — seven courses that follow the arc of Chef Voss's vision from a delicate amuse-bouche through to dessert. Our sommelier can recommend a pairing, or you're welcome to explore our wine list independently. Is there anything particular about the evening I should note for your reservation — an ingredient preference, a dietary need, or a special touch you'd like us to arrange?";
}

export default function MenuChat() {
  const [messages, setMessages] = useState<Message[]>([openingMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const el = messagesContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || loading) return;
    setShowSuggestions(false);
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 500));
    const aiMsg: Message = { role: "ai", content: getAIResponse(text) };
    setMessages((prev) => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <div className="bg-white border border-[#E8E0D5]">
      <div ref={messagesContainerRef} className="h-[420px] overflow-y-auto p-6 space-y-5">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "ai" && (
                <div className="w-8 h-8 bg-[#1C3A2A] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FernLeaf className="w-4 h-4 text-[#F9F6F0]" />
                </div>
              )}
              <div
                className={`max-w-[80%] px-4 py-3 font-jost text-sm leading-relaxed ${
                  msg.role === "ai"
                    ? "bg-[#1C3A2A] text-[#F9F6F0]"
                    : "bg-[#F9F6F0] border border-[#E8E0D5] text-[#3D3530]"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 bg-[#1C3A2A] rounded-full flex items-center justify-center flex-shrink-0">
                <FernLeaf className="w-4 h-4 text-[#F9F6F0]" />
              </div>
              <div className="bg-[#1C3A2A] px-4 py-3 flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                    className="w-1.5 h-1.5 bg-[#F9F6F0]/60 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showSuggestions && (
        <div className="px-6 py-4 border-t border-[#E8E0D5] flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => handleSend(s)}
              className="font-jost text-xs tracking-wide px-3 py-1.5 border border-[#E8E0D5] text-[#7A6E65] hover:border-[#1C3A2A] hover:text-[#1C3A2A] transition-colors duration-200"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="flex border-t border-[#E8E0D5]">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
          placeholder="Tell us about your evening..."
          className="flex-1 px-6 py-4 font-jost text-sm text-[#3D3530] placeholder-[#7A6E65] focus:outline-none bg-transparent"
        />
        <button
          onClick={() => handleSend(input)}
          disabled={loading || !input.trim()}
          className="px-5 text-[#1C3A2A] hover:text-[#2D5A40] transition-colors disabled:opacity-30"
          aria-label="Send"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
