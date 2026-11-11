import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import OldCodeSection from "@/components/OldCodeSection";
import VideoSection from "@/components/VideoSection";
import AnnaSection from "@/components/AnnaSection";
import DNASection from "@/components/DNASection";
import UnitySection from "@/components/UnitySection";
import HomeReviewsSection from "@/components/HomeReviewsSection";
import ProgramsSection from "@/components/ProgramsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import { HomeJsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/translations";

export default function Home({ params }: { params: { lang: Lang } }) {
  return (
    <main className="home">
      {/* JSON-LD: Organization + Person + WebSite для Google knowledge panel */}
      <HomeJsonLd lang={params.lang} />
      {/* Порядок блоков — по макету главной (файл b1fP02HP6qKjQXCROHKRLO,
          03.11.2026): «Эволюция интеллекта», «Reality Intelligence» и
          «Архетипы RI» из главной убраны, добавлены «Отзывы», «Продукты
          Академии» подняты сразу под них. */}
      <HeroSection />
      <ProblemSection />
      <OldCodeSection />
      <HomeReviewsSection />
      <ProgramsSection />
      <VideoSection />
      <AnnaSection />
      <DNASection />
      <UnitySection />
      <FAQSection defaultOpen={0} contactLink />
      <Footer />
    </main>
  );
}
