import { segments } from "@/data/data";
import { SectionHeader } from "@/components/SectionHeader";

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs font-medium text-steel">
        <span>{label}</span>
        <span className="text-slateNavy">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-600 to-cyan-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function SegmentOverview() {
  return (
    <section id="segment-insights" className="space-y-8">
      <SectionHeader
        eyebrow="Segment Opportunity"
        title="Where LA28 Can Drive the Highest Strategic Return"
        description="Each segment combines strategic relevance, partnership fit, and brand opportunity to guide where Autodesk should focus activation resources."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {segments.map((segment) => (
          <article
            key={segment.name}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-executive"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-slateNavy">{segment.name}</h3>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                Executive Priority
              </span>
            </div>

            <div className="space-y-3">
              <ScoreBar label="Strategic Relevance" value={segment.strategicRelevance} />
              <ScoreBar label="Partnership Fit" value={segment.partnershipFit} />
              <ScoreBar label="Brand Opportunity" value={segment.brandOpportunity} />
            </div>

            <div className="mt-5 space-y-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-steel">
              <p>
                <span className="font-semibold text-slateNavy">Capability alignment:</span> {segment.capabilityAlignment}
              </p>
              <p>
                <span className="font-semibold text-slateNavy">Activation theme:</span> {segment.activationTheme}
              </p>
              <p>{segment.rationale}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
