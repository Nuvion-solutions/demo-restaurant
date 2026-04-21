import { NextRequest, NextResponse } from "next/server";

function getRecommendation(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("anniversary") || lower.includes("romantic")) {
    return "How lovely — congratulations on your anniversary. For an evening like this, I would suggest our full seven-course tasting menu paired with Roederer Champagne on arrival. Chef Voss will prepare something personal for your table.";
  }
  if (lower.includes("vegetarian") || lower.includes("vegan")) {
    return "Chef Voss's vegetable cookery is extraordinary — many guests tell us the vegetarian journey surprises them most. Our mushroom consommé and the hand-cut tagliatelle with summer truffle are not to be missed. We also offer a fully plant-based progression upon request.";
  }
  if (lower.includes("gluten")) {
    return "You are in excellent hands. Our kitchen accommodates gluten-free guests without any compromise. The oyster course, mushroom consommé, halibut, and pavlova dessert are all naturally gluten-free in their current form.";
  }
  if (lower.includes("birthday")) {
    return "A birthday at Verdant is always a pleasure to host. Chef Voss typically sends a small surprise mid-meal, and we will arrange something beautiful for dessert. What is the guest of honor most excited to taste?";
  }
  if (lower.includes("business")) {
    return "Verdant is an excellent choice for a business dinner. The five-course menu concludes at a reasonable hour, and our garden room table offers pleasant privacy. Shall I note a quieter seating preference?";
  }
  if (lower.includes("first") || lower.includes("first time")) {
    return "We are so glad you are joining us. For a first visit, the seven-course tasting menu is the fullest expression of what we do — your server will walk you through the story behind each course. Do not hesitate to ask any question; Chef Voss loves curious guests.";
  }
  if (lower.includes("wine") || lower.includes("natural wine")) {
    return "Our wine program is curated by sommelier Marcus Chen across 400 selections. I would recommend adding the wine pairing to your tasting menu — Marcus selects eight to nine pours that trace the meal beautifully. Do you have a favourite region?";
  }
  if (lower.includes("large group") || lower.includes("group")) {
    return "For larger parties, our private dining room seats up to 24 guests with a bespoke menu and dedicated service. Our events team would be delighted to help plan your evening.";
  }

  return "Thank you for sharing that. I would suggest beginning with our seven-course tasting menu — it unfolds at a leisurely pace and tells the full story of what Chef Voss does best. Is there anything specific I should note for your reservation?";
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { message } = body;

  await new Promise((r) => setTimeout(r, 600));

  return NextResponse.json({
    response: getRecommendation(message || ""),
  });
}
