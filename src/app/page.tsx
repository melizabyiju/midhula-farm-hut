import { PondHero } from "@/components/PondHero";
import { IntroductionSection } from "@/components/IntroductionSection";
import { CollectionSection } from "@/components/CollectionSection";
import { FarmShowcaseSection } from "@/components/FarmShowcaseSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#04121f] text-[#f0f7f4]">
      <PondHero />
      <IntroductionSection />
      <CollectionSection />
      <FarmShowcaseSection />
      <Footer />
    </main>
  );
}
