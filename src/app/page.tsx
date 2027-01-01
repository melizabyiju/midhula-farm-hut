import { PondHero } from "@/components/PondHero";
import { IntroductionSection } from "@/components/IntroductionSection";
import { CollectionSection } from "@/components/CollectionSection";
import { Footer } from "@/components/Footer";

const SITE_URL = "https://midhula-farm-website.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "PetStore"],
      "@id": `${SITE_URL}/#business`,
      name: "Midhula Farm Hut",
      description:
        "A Little World of Aquatic Wonders. Ornamental fish farm in Nooluvally, Thrissur, Kerala raising vibrant guppies, platies, dwarf shrimp, crayfish, and ornamental cichlids.",
      url: SITE_URL,
      telephone: "+918129120437",
      image: `${SITE_URL}/images/pond-ref.jpg`,
      logo: `${SITE_URL}/images/logo.png`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Nooluvally",
        addressLocality: "Thrissur",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "State",
        name: "Kerala",
      },
      sameAs: [
        "https://www.instagram.com/midhula_farm_hut/",
        "https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Ornamental Fish & Aquatic Life",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Fancy Guppies (Poecilia reticulata)",
              image: `${SITE_URL}/images/guppy-hero.jpg`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Colourful Platies (Xiphophorus maculatus)",
              image: `${SITE_URL}/images/collection-1.png`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Dwarf Shrimp (Neocaridina & Caridina)",
              image: `${SITE_URL}/images/collection-2.png`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Freshwater Crayfish (Procambarus & Cherax)",
              image: `${SITE_URL}/images/collection-3.png`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Ornamental Cichlids",
              image: `${SITE_URL}/images/collection-4.png`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Show Guppy Pairs",
              image: `${SITE_URL}/images/guppy-showcase.png`,
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Midhula Farm Hut",
      description:
        "Ornamental fish farm in Nooluvally, Thrissur, Kerala.",
      publisher: {
        "@id": `${SITE_URL}/#business`,
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-[#04121f] text-[#f0f7f4]">
        <PondHero />
        <IntroductionSection />
        <CollectionSection />
        <Footer />
      </main>
    </>
  );
}
