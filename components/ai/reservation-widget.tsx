"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import { format } from "date-fns";

const step1Schema = z.object({
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  guests: z.string().min(1, "Please select party size"),
});

const step2Schema = z.object({
  occasion: z.string().optional(),
  dietary: z.string().optional(),
  requests: z.string().optional(),
});

const step3Schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
});

type Step1 = z.infer<typeof step1Schema>;
type Step2 = z.infer<typeof step2Schema>;
type Step3 = z.infer<typeof step3Schema>;

interface FormData extends Step1, Step2, Step3 {}

const times = [
  "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
  "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
];

const occasions = [
  "Anniversary", "Birthday", "Business Dinner",
  "First Visit", "Proposal", "Celebration", "No Special Occasion",
];

const inputClass =
  "w-full border border-[#E8E0D5] bg-[#F9F6F0] px-4 py-3.5 font-jost text-sm text-[#3D3530] focus:outline-none focus:border-[#1C3A2A] transition-colors duration-200 placeholder-[#7A6E65]";

const labelClass = "block font-jost text-xs tracking-[0.15em] text-[#7A6E65] uppercase mb-2";

function StepDot({ n, current }: { n: number; current: number }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-jost transition-all duration-300 ${
          n < current
            ? "bg-[#1C3A2A] text-[#F9F6F0]"
            : n === current
            ? "border-2 border-[#1C3A2A] text-[#1C3A2A]"
            : "border border-[#E8E0D5] text-[#7A6E65]"
        }`}
      >
        {n < current ? <Check size={12} /> : n}
      </div>
      {n < 3 && <div className={`w-16 h-px ${n < current ? "bg-[#1C3A2A]" : "bg-[#E8E0D5]"}`} />}
    </div>
  );
}

type MockResult = {
  status: "confirmed" | "waitlist";
  confirmationCode?: string;
  message: string;
  tableDetails?: string;
  personalNote?: string;
  dietaryNote?: string;
  reminders?: string[];
  addOns?: { name: string; description: string; price: string }[];
  position?: number;
  alternatives?: string[];
  waitlistNote?: string;
};

function generateMockResponse(data: Partial<FormData>): MockResult {
  const isSpecialDate = data.date
    ? new Date(data.date).getDay() === 5 || new Date(data.date).getDay() === 6
    : false;

  if (isSpecialDate && Math.random() > 0.7) {
    return {
      status: "waitlist",
      position: Math.floor(Math.random() * 4) + 2,
      message: "That evening is fully reserved, but we have added you to our waitlist.",
      alternatives: [
        "The following Saturday at 6:00 PM is available",
        "Sunday at 7:30 PM has openings",
      ],
      waitlistNote:
        "We release held reservations at 4 PM day-of and will reach out immediately if a table opens.",
    };
  }

  const personalNotes: Record<string, string> = {
    Anniversary:
      "We have noted your anniversary. Our team will have something special waiting — champagne on arrival and a message from Chef Voss.",
    Birthday:
      "Happy birthday in advance. We will ensure your celebration feels entirely singular — a small surprise from the kitchen awaits.",
    Proposal:
      "We are honored to be part of this moment. Please know our team will be quietly attentive, and we have arranged the most intimate corner of the room.",
    "Business Dinner":
      "We have selected a quieter table in the garden room, ideal for conversation. Our sommelier will be available to guide your wine selections.",
    "First Visit":
      "We are delighted to welcome you to Verdant for the first time. Your server will take a moment to walk you through the evening's tasting journey.",
  };

  return {
    status: "confirmed",
    confirmationCode: "VRD-" + Math.floor(Math.random() * 9000 + 1000),
    message: "Your table is confirmed. We look forward to welcoming you to Verdant.",
    tableDetails:
      "You will be seated in our garden room — a quiet corner with a view of the courtyard.",
    personalNote:
      personalNotes[data.occasion || ""] ||
      "Your reservation has been noted with care. We look forward to making your evening exceptional.",
    dietaryNote: data.dietary
      ? "Our kitchen has been notified of your dietary needs. Chef Voss ensures every course reflects your requirements with the same artistry as the full menu."
      : undefined,
    reminders: [
      "A confirmation will arrive by email shortly",
      "We will send a gentle reminder 24 hours before your visit",
      "Cancellations welcomed up to 48 hours in advance",
    ],
    addOns: [
      {
        name: "Wine Pairing",
        description: "Sommelier-selected pairings for each course",
        price: "$95 per guest",
      },
      {
        name: "Cheese Course",
        description: "Three artisan cheeses with house accompaniments",
        price: "$28 per guest",
      },
    ],
  };
}

export default function ReservationWidget() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<FormData>>({});
  const [result, setResult] = useState<MockResult | null>(null);
  const [loading, setLoading] = useState(false);

  const form1 = useForm<Step1>({ resolver: zodResolver(step1Schema) });
  const form2 = useForm<Step2>({ resolver: zodResolver(step2Schema) });
  const form3 = useForm<Step3>({ resolver: zodResolver(step3Schema) });

  const handleStep1 = (data: Step1) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(2);
  };

  const handleStep2 = (data: Step2) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(3);
  };

  const handleStep3 = async (data: Step3) => {
    const final = { ...formData, ...data };
    setFormData(final);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setResult(generateMockResponse(final));
    setLoading(false);
    setStep(4);
  };

  if (step === 4 && result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white border border-[#E8E0D5] p-10"
      >
        {result.status === "confirmed" ? (
          <>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#1C3A2A] rounded-full flex items-center justify-center">
                <Check size={18} className="text-[#F9F6F0]" />
              </div>
              <div>
                <p className="font-cormorant text-[#1C3A2A] text-xl font-medium">
                  Reservation Confirmed
                </p>
                <p className="font-jost text-xs text-[#7A6E65] tracking-wide">
                  {result.confirmationCode}
                </p>
              </div>
            </div>

            <p className="font-cormorant italic text-[#3D3530] text-xl leading-relaxed mb-6">
              &ldquo;{result.message}&rdquo;
            </p>

            <div className="space-y-5 border-t border-[#E8E0D5] pt-6">
              <div>
                <p className="font-jost text-xs tracking-[0.15em] text-[#B8973A] uppercase mb-1">
                  Your Table
                </p>
                <p className="font-jost text-sm text-[#3D3530]">{result.tableDetails}</p>
              </div>

              <div>
                <p className="font-jost text-xs tracking-[0.15em] text-[#B8973A] uppercase mb-1">
                  A Note from Our Team
                </p>
                <p className="font-jost text-sm text-[#3D3530] leading-relaxed">
                  {result.personalNote}
                </p>
              </div>

              {result.dietaryNote && (
                <div>
                  <p className="font-jost text-xs tracking-[0.15em] text-[#B8973A] uppercase mb-1">
                    Dietary Needs
                  </p>
                  <p className="font-jost text-sm text-[#3D3530] leading-relaxed">
                    {result.dietaryNote}
                  </p>
                </div>
              )}

              <div>
                <p className="font-jost text-xs tracking-[0.15em] text-[#B8973A] uppercase mb-2">
                  To Remember
                </p>
                <ul className="space-y-1">
                  {result.reminders?.map((r) => (
                    <li key={r} className="font-jost text-sm text-[#7A6E65] flex items-start gap-2">
                      <span className="text-[#B8973A] mt-0.5">·</span> {r}
                    </li>
                  ))}
                </ul>
              </div>

              {result.addOns && (
                <div>
                  <p className="font-jost text-xs tracking-[0.15em] text-[#B8973A] uppercase mb-3">
                    Enhance Your Evening
                  </p>
                  <div className="space-y-3">
                    {result.addOns.map((a) => (
                      <div key={a.name} className="flex justify-between items-start border-b border-[#E8E0D5] pb-3 last:border-0">
                        <div>
                          <p className="font-cormorant text-[#3D3530] font-medium">{a.name}</p>
                          <p className="font-jost text-xs text-[#7A6E65]">{a.description}</p>
                        </div>
                        <span className="font-jost text-sm text-[#B8973A] ml-4 whitespace-nowrap">
                          {a.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="font-cormorant text-[#3D3530] text-2xl font-light mb-2">
              Added to Waitlist
            </p>
            <p className="font-jost text-xs text-[#B8973A] tracking-wide mb-6">
              Position #{result.position}
            </p>
            <p className="font-jost text-sm text-[#3D3530] leading-relaxed mb-6">
              {result.message}
            </p>
            <div>
              <p className="font-jost text-xs tracking-[0.15em] text-[#B8973A] uppercase mb-2">
                Alternatives Available
              </p>
              <ul className="space-y-1 mb-5">
                {result.alternatives?.map((a) => (
                  <li key={a} className="font-jost text-sm text-[#3D3530] flex items-start gap-2">
                    <span className="text-[#B8973A]">·</span> {a}
                  </li>
                ))}
              </ul>
              <p className="font-jost text-xs text-[#7A6E65] leading-relaxed">
                {result.waitlistNote}
              </p>
            </div>
          </>
        )}

        <button
          onClick={() => { setStep(1); setResult(null); setFormData({}); }}
          className="mt-8 font-jost text-xs tracking-[0.15em] text-[#7A6E65] uppercase hover:text-[#1C3A2A] transition-colors"
        >
          Make Another Reservation
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border border-[#E8E0D5] p-8 md:p-10">
      <div className="flex items-center justify-center mb-10">
        {[1, 2, 3].map((n) => (
          <StepDot key={n} n={n} current={step} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.form
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            onSubmit={form1.handleSubmit(handleStep1)}
            className="space-y-6"
          >
            <div>
              <label className={labelClass}>Date</label>
              <input
                type="date"
                {...form1.register("date")}
                min={new Date().toISOString().split("T")[0]}
                className={inputClass}
              />
              {form1.formState.errors.date && (
                <p className="mt-1 font-jost text-xs text-red-500">{form1.formState.errors.date.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass}>Time</label>
              <select {...form1.register("time")} className={inputClass}>
                <option value="">Select a time</option>
                {times.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {form1.formState.errors.time && (
                <p className="mt-1 font-jost text-xs text-red-500">{form1.formState.errors.time.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass}>Party Size</label>
              <select {...form1.register("guests")} className={inputClass}>
                <option value="">Select party size</option>
                {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n} guests</option>
                ))}
              </select>
              {form1.formState.errors.guests && (
                <p className="mt-1 font-jost text-xs text-red-500">{form1.formState.errors.guests.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full font-jost text-sm tracking-[0.2em] uppercase py-4 bg-[#1C3A2A] text-[#F9F6F0] hover:bg-[#2D5A40] transition-colors duration-300 flex items-center justify-center gap-2"
            >
              Continue <ChevronRight size={16} />
            </button>
          </motion.form>
        )}

        {step === 2 && (
          <motion.form
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            onSubmit={form2.handleSubmit(handleStep2)}
            className="space-y-6"
          >
            <div>
              <label className={labelClass}>Occasion</label>
              <select {...form2.register("occasion")} className={inputClass}>
                <option value="">No special occasion</option>
                {occasions.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Dietary Requirements</label>
              <input
                type="text"
                {...form2.register("dietary")}
                placeholder="Vegetarian, gluten-free, allergies..."
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Special Requests</label>
              <textarea
                {...form2.register("requests")}
                rows={3}
                placeholder="A quiet table, a special arrangement, anything we should know..."
                className={`${inputClass} resize-none`}
              />
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 font-jost text-sm tracking-[0.15em] uppercase py-4 border border-[#E8E0D5] text-[#7A6E65] hover:border-[#1C3A2A] hover:text-[#1C3A2A] transition-colors duration-300"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 font-jost text-sm tracking-[0.2em] uppercase py-4 bg-[#1C3A2A] text-[#F9F6F0] hover:bg-[#2D5A40] transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Continue <ChevronRight size={16} />
              </button>
            </div>
          </motion.form>
        )}

        {step === 3 && (
          <motion.form
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            onSubmit={form3.handleSubmit(handleStep3)}
            className="space-y-6"
          >
            <div>
              <label className={labelClass}>Full Name</label>
              <input
                type="text"
                {...form3.register("name")}
                placeholder="Your name"
                className={inputClass}
              />
              {form3.formState.errors.name && (
                <p className="mt-1 font-jost text-xs text-red-500">{form3.formState.errors.name.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass}>Email Address</label>
              <input
                type="email"
                {...form3.register("email")}
                placeholder="your@email.com"
                className={inputClass}
              />
              {form3.formState.errors.email && (
                <p className="mt-1 font-jost text-xs text-red-500">{form3.formState.errors.email.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                type="tel"
                {...form3.register("phone")}
                placeholder="(212) 555-0000"
                className={inputClass}
              />
              {form3.formState.errors.phone && (
                <p className="mt-1 font-jost text-xs text-red-500">{form3.formState.errors.phone.message}</p>
              )}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 font-jost text-sm tracking-[0.15em] uppercase py-4 border border-[#E8E0D5] text-[#7A6E65] hover:border-[#1C3A2A] hover:text-[#1C3A2A] transition-colors duration-300"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 font-jost text-sm tracking-[0.2em] uppercase py-4 bg-[#1C3A2A] text-[#F9F6F0] hover:bg-[#2D5A40] transition-colors duration-300 disabled:opacity-60"
              >
                {loading ? "Confirming..." : "Confirm Reservation"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <p className="mt-6 font-jost text-xs text-[#7A6E65] text-center">
        Difficulty reserving? Call us at{" "}
        <a href="tel:+12125550318" className="text-[#1C3A2A]">(212) 555-0318</a>
      </p>
    </div>
  );
}
