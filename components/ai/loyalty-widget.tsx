"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Star } from "lucide-react";

const schema = z.object({
  guestName: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  visitDate: z.string().min(1, "Please select your visit date"),
});

type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full border border-[#E8E0D5] bg-[#F9F6F0] px-4 py-3.5 font-jost text-sm text-[#3D3530] focus:outline-none focus:border-[#1C3A2A] transition-colors duration-200 placeholder-[#7A6E65]";

const labelClass =
  "block font-jost text-xs tracking-[0.15em] text-[#7A6E65] uppercase mb-2";

interface EmailPreview {
  guestName: string;
  visitDate: string;
  email: string;
}

function EmailCard({ data }: { data: EmailPreview }) {
  const formattedDate = (() => {
    try {
      return format(new Date(data.visitDate + "T12:00:00"), "EEEE, MMMM d, yyyy");
    } catch {
      return data.visitDate;
    }
  })();

  const firstName = data.guestName.split(" ")[0];

  return (
    <div className="border border-[#E8E0D5] bg-white overflow-hidden">
      <div className="bg-[#1C3A2A] px-8 py-6 text-center">
        <p className="font-cormorant text-[#F9F6F0] text-2xl tracking-[0.3em] uppercase font-medium">
          Verdant
        </p>
        <p className="font-cormorant italic text-[#F9F6F0]/70 text-sm mt-1">
          Where Every Season Tells a Story
        </p>
      </div>

      <div className="px-8 py-8">
        <p className="font-jost text-[#7A6E65] text-xs tracking-[0.2em] uppercase mb-1">
          Subject
        </p>
        <p className="font-cormorant text-[#1A1A1A] text-xl font-medium mb-8">
          {firstName}, your evening with us — a note from Chef Voss
        </p>

        <div className="space-y-4 font-jost text-sm text-[#3D3530] leading-relaxed">
          <p>Dear {data.guestName},</p>
          <p>
            It was a genuine pleasure to have you at Verdant on {formattedDate}. I
            hope the evening felt unhurried, and that at least one course surprised
            you — that is always the hope.
          </p>
          <p>
            Your table is already reserved in our memory. When you return — and I
            hope you will — your preferences will be known, your favorites noted, and
            the experience will feel, as it should, like coming home.
          </p>
          <p className="italic text-[#7A6E65]">— Chef Elara Voss</p>
        </div>

        <div className="mt-8 p-5 bg-[#F2EDE4] border border-[#E8E0D5]">
          <div className="flex items-center gap-3 mb-3">
            <Star size={16} className="text-[#B8973A]" strokeWidth={1.5} />
            <p className="font-cormorant text-[#1C3A2A] text-lg font-medium">
              Verdant Circle — Silver
            </p>
          </div>
          <p className="font-jost text-xs text-[#7A6E65] leading-relaxed mb-4">
            You are now a Silver member of The Verdant Circle. On your next visit,
            a complimentary artisan cheese course awaits — our way of saying thank
            you for returning.
          </p>
          <div className="flex justify-between items-center font-jost text-xs">
            <span className="text-[#7A6E65]">Visits: 1 of 3 to Gold</span>
            <span className="text-[#B8973A]">Reward: Cheese Course</span>
          </div>
          <div className="mt-2 h-1.5 bg-[#E8E0D5]">
            <div className="h-full bg-[#B8973A] w-1/3" />
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href="/reservations"
            className="font-jost text-sm tracking-[0.2em] uppercase px-8 py-3.5 bg-[#1C3A2A] text-[#F9F6F0] inline-block hover:bg-[#2D5A40] transition-colors"
          >
            Reserve Your Return
          </a>
        </div>

        <p className="mt-6 font-jost text-[10px] text-[#7A6E65] text-center">
          47 Bank Street · West Village · New York, NY 10014
        </p>
      </div>
    </div>
  );
}

export default function LoyaltyWidget() {
  const [preview, setPreview] = useState<EmailPreview | null>(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setPreview(data);
    setLoading(false);
  };

  if (preview) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <EmailCard data={preview} />
        <p className="mt-6 font-jost text-xs text-[#7A6E65] text-center leading-relaxed">
          This demonstrates Nuvion&apos;s automated post-visit follow-up system
          — sent automatically 24 hours after every dining experience.
        </p>
        <div className="text-center mt-4">
          <button
            onClick={() => setPreview(null)}
            className="font-jost text-xs tracking-[0.15em] text-[#7A6E65] uppercase hover:text-[#1C3A2A] transition-colors"
          >
            Try Another Guest
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border border-[#E8E0D5] p-8 md:p-10">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className={labelClass}>Guest Name</label>
          <input
            type="text"
            {...register("guestName")}
            placeholder="Full name"
            className={inputClass}
          />
          {errors.guestName && (
            <p className="mt-1 font-jost text-xs text-red-500">{errors.guestName.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Email Address</label>
          <input
            type="email"
            {...register("email")}
            placeholder="guest@email.com"
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1 font-jost text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Visit Date</label>
          <input
            type="date"
            {...register("visitDate")}
            max={new Date().toISOString().split("T")[0]}
            className={inputClass}
          />
          {errors.visitDate && (
            <p className="mt-1 font-jost text-xs text-red-500">{errors.visitDate.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full font-jost text-sm tracking-[0.2em] uppercase py-4 bg-[#1C3A2A] text-[#F9F6F0] hover:bg-[#2D5A40] transition-colors duration-300 disabled:opacity-60"
        >
          {loading ? "Generating your follow-up..." : "Preview Follow-up Email"}
        </button>
      </form>
      <p className="mt-5 font-jost text-xs text-[#7A6E65] text-center">
        Enter any guest details to preview the automated follow-up email.
      </p>
    </div>
  );
}
