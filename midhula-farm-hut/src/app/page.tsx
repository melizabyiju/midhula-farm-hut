import { PondHero } from "@/components/PondHero";
import { IntroductionSection } from "@/components/IntroductionSection";
import { CollectionSection } from "@/components/CollectionSection";
import { FarmShowcaseSection } from "@/components/FarmShowcaseSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#041814] text-[#e8f2ee]">
      <PondHero />
      <IntroductionSection />
      <CollectionSection />
      <FarmShowcaseSection />
      <CtaSection />
      <Footer />
      <MobileNav />
    </main>
  );
}
