import { recommendations } from "@/data/data";
import { SectionHeader } from "@/components/SectionHeader";

export function RecommendationsSection() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Strategic Recommendations"
        title="Top Actions to Strengthen Brand Impact and Industry Engagement"
        description="Priority moves are framed around business impact, measurement discipline, and segment-specific positioning."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {recommendations.map((recommendation) => (
          <article key={recommendation.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-slateNavy">{recommendation.title}</h3>
              <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                {recommendation.priority}
              </span>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-steel">
              <p>
                <span className="font-semibold text-slateNavy">Why it matters:</span> {recommendation.whyItMatters}
              </p>
              <p>
                <span className="font-semibold text-slateNavy">Expected business effect:</span> {recommendation.expectedEffect}
              </p>
              <p>
                <span className="font-semibold text-slateNavy">KPIs influenced:</span>{" "}
                {recommendation.impactedKpis.join(", ")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
