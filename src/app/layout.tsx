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

const SITE_URL = "https://midhula-farm-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Midhula Farm Hut | Ornamental Fish Farm in Thrissur, Kerala",
    template: "%s | Midhula Farm Hut",
  },
  description:
    "A Little World of Aquatic Wonders. Discover vibrant farm-bred guppies, platies, dwarf shrimp, crayfish, and ornamental cichlids in Nooluvally, Thrissur, Kerala.",
  keywords: [
    "Midhula Farm Hut",
    "ornamental fish farm Thrissur",
    "aquarium fish Kerala",
    "guppy farm Thrissur",
    "fancy guppies Kerala",
    "platy fish Thrissur",
    "dwarf shrimp Kerala",
    "freshwater crayfish India",
    "ornamental cichlids Thrissur",
    "Nooluvally fish farm",
  ],
  authors: [{ name: "Midhula Farm Hut", url: SITE_URL }],
  creator: "Midhula Farm Hut",
  publisher: "Midhula Farm Hut",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Midhula Farm Hut",
    title: "Midhula Farm Hut | Ornamental Fish Farm in Thrissur, Kerala",
    description:
      "A Little World of Aquatic Wonders. Discover vibrant farm-bred guppies, platies, dwarf shrimp, crayfish, and ornamental cichlids in Nooluvally, Thrissur, Kerala.",
    images: [
      {
        url: "/images/pond-ref.jpg",
        width: 1200,
        height: 630,
        alt: "Natural ornamental fish pond at Midhula Farm Hut in Nooluvally, Thrissur, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Midhula Farm Hut | Ornamental Fish Farm in Thrissur, Kerala",
    description:
      "A Little World of Aquatic Wonders. Farm-bred ornamental guppies, platies, dwarf shrimp, crayfish, and cichlids in Thrissur, Kerala.",
    images: ["/images/pond-ref.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo.png",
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
      className={`${playfair.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/images/pond-water-bg.jpg" fetchPriority="high" />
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
