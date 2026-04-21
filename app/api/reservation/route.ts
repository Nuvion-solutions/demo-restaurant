import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { occasion, date } = body;

  await new Promise((r) => setTimeout(r, 500));

  const isWeekend = date ? new Date(date).getDay() % 6 === 0 : false;
  const isFullyBooked = isWeekend && Math.random() > 0.7;

  if (isFullyBooked) {
    return NextResponse.json({
      status: "waitlist",
      position: Math.floor(Math.random() * 4) + 2,
      message:
        "That evening is fully reserved, but we have added you to our waitlist.",
      alternatives: [
        "The following Saturday at 6:00 PM is available",
        "Sunday at 7:30 PM has openings",
      ],
      waitlistNote:
        "We release held reservations at 4 PM day-of and will reach out immediately if a table opens.",
    });
  }

  const personalNotes: Record<string, string> = {
    Anniversary:
      "We have noted your anniversary. Our team will have something special waiting — champagne on arrival and a message from Chef Voss.",
    Birthday:
      "Happy birthday in advance. We will ensure your celebration feels entirely singular.",
    Proposal:
      "We are honoured to be part of this moment. Our team will be quietly attentive, and we have arranged the most intimate corner of the room.",
    "Business Dinner":
      "We have selected a quieter table in the garden room, ideal for conversation.",
    "First Visit":
      "We are delighted to welcome you to Verdant for the first time.",
  };

  return NextResponse.json({
    status: "confirmed",
    confirmationCode: "VRD-" + Math.floor(Math.random() * 9000 + 1000),
    message:
      "Your table is confirmed. We look forward to welcoming you to Verdant.",
    tableDetails:
      "You will be seated in our garden room — a quiet corner with a view of the courtyard.",
    personalNote:
      personalNotes[occasion] ||
      "Your reservation has been noted with care. We look forward to making your evening exceptional.",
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
  });
}
