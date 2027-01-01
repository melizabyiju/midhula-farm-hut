import { PondHero } from "@/components/PondHero";
import { CollectionSection } from "@/components/CollectionSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#04121f] text-[#f0f7f4]">
      <PondHero />
      <CollectionSection />
      <Footer />
    </main>
  );
}
