import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Verdant — Where Every Season Tells a Story",
  description:
    "Michelin-starred modern American tasting menus in the West Village, New York. Chef Elara Voss. Seasonal. Intimate. Unforgettable.",
  openGraph: {
    title: "Verdant NYC",
    description:
      "Michelin One Star. NYT 3 Stars. A farm-to-table tasting experience in the West Village.",
    siteName: "Verdant",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} antialiased`}
    >
      <body className="font-jost bg-[#F9F6F0] text-[#3D3530] min-h-full">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
