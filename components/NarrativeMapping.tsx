import { narratives } from "@/data/data";
import { SectionHeader } from "@/components/SectionHeader";

export function NarrativeMapping() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Narrative Mapping"
        title="From Olympic Context to Segment-Specific Business Relevance"
        description="A strategic storyline framework connecting LA28 themes to industry needs, Autodesk capabilities, and downstream segment relevance."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {narratives.map((narrative, index) => (
          <article key={`${narrative.segment}-${index}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{narrative.segment}</p>
            <div className="space-y-2 text-sm leading-relaxed text-steel">
              <p>
                <span className="font-semibold text-slateNavy">Olympic Theme:</span> {narrative.olympicTheme}
              </p>
              <p>
                <span className="font-semibold text-slateNavy">Industry Need:</span> {narrative.industryNeed}
              </p>
              <p>
                <span className="font-semibold text-slateNavy">Autodesk Capability:</span> {narrative.autodeskCapability}
              </p>
              <p>
                <span className="font-semibold text-slateNavy">Business Relevance:</span> {narrative.businessRelevance}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
