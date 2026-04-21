import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { guestName, visitDate } = body;

  const firstName = guestName?.split(" ")[0] || "Guest";

  await new Promise((r) => setTimeout(r, 500));

  return NextResponse.json({
    subject: `${firstName}, your evening with us — a note from Chef Voss`,
    body: `Dear ${guestName},\n\nIt was a genuine pleasure to have you at Verdant on ${visitDate}. I hope the evening felt unhurried, and that at least one course surprised you — that is always the hope.\n\nYour table is already reserved in our memory. When you return — and I hope you will — your preferences will be known, your favourites noted, and the experience will feel, as it should, like coming home.\n\n— Chef Elara Voss`,
    loyaltyTier: "Verdant Circle — Silver",
    reward: "Complimentary artisan cheese course on your next visit",
    visitCount: 1,
    visitsToNext: 2,
  });
}
