import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alishh & Co. — Creative Digital Studio | AI Video Ads, Design & Websites",
  description:
    "Alishh & Co. is a creative digital studio crafting AI product video ads, social media design and websites for small businesses, restaurants and growing brands.",
  keywords: ["AI video ads", "product video", "graphic design", "social media design", "website design", "Alishh & Co."],
  openGraph: {
    title: "Alishh & Co. — Creative Digital Studio",
    description: "AI Video Ads • Graphic Design • Websites. Business wahi, pehchan nayi.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
