import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Midhula Farm Hut | Ornamental Fish Farm in Thrissur, Kerala",
  description:
    "A Little World of Aquatic Wonders. Discover vibrant guppies, platies, shrimp, crayfish, and ornamental cichlids bred with care in Nooluvally, Thrissur, Kerala.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/images/pond-water-bg.jpg" />
        <link rel="preload" as="image" href="/images/fish-guppy.png" />
        <link rel="preload" as="image" href="/images/fish-platy.png" />
        <link rel="preload" as="image" href="/images/lily-pad.png" />
        <link rel="preload" as="image" href="/images/lotus-pad.png" />
      </head>
      <body className="min-h-full bg-[#041814] text-[#e8f2ee] font-sans selection:bg-[#2a7b67] selection:text-white">
        {children}
      </body>
    </html>
  );
}
