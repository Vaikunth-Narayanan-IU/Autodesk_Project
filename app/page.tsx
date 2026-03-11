import { ActivationMatrix } from "@/components/ActivationMatrix";
import { HeroSection } from "@/components/HeroSection";
import { KpiScorecard } from "@/components/KpiScorecard";
import { NarrativeMapping } from "@/components/NarrativeMapping";
import { RecommendationsSection } from "@/components/RecommendationsSection";
import { SegmentOverview } from "@/components/SegmentOverview";
import { StrategyBriefSection } from "@/components/StrategyBriefSection";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[length:22px_22px] opacity-40" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-14">
        <HeroSection />
        <SegmentOverview />
        <NarrativeMapping />
        <KpiScorecard />
        <ActivationMatrix />
        <RecommendationsSection />
        <StrategyBriefSection />
      </div>
    </main>
  );
}
