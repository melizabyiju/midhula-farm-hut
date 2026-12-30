import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
      className={`${cormorant.variable} ${jakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#041814] text-[#e8f2ee] font-sans selection:bg-[#2a7b67] selection:text-white">
        {children}
      </body>
    </html>
  );
}
