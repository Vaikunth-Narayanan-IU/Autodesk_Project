"use client";

import { strategyBrief } from "@/data/data";
import { SectionHeader } from "@/components/SectionHeader";

function buildBriefText() {
  const lines = [strategyBrief.headline, ""];
  for (const section of strategyBrief.sections) {
    lines.push(section.title);
    lines.push(section.body);
    lines.push("");
  }
  return lines.join("\n");
}

export function StrategyBriefSection() {
  const downloadBrief = () => {
    const text = buildBriefText();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "autodesk_la28_strategy_brief.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="strategy-brief" className="space-y-8">
      <SectionHeader
        eyebrow="Mini Strategy Brief"
        title="Executive Summary for Leadership Discussion"
        description="A concise strategic narrative designed to support internal alignment and external-facing partnership activation decisions."
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-executive sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h3 className="text-xl font-semibold text-slateNavy">{strategyBrief.headline}</h3>
            <p className="mt-2 text-sm text-steel">Prepared as a strategy prototype for Autodesk Product Development & Manufacturing Solutions.</p>
          </div>
          <button
            onClick={downloadBrief}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slateNavy transition hover:bg-slate-100"
          >
            Download Brief
          </button>
        </div>

        <div className="space-y-5">
          {strategyBrief.sections.map((section) => (
            <article key={section.title} className="rounded-xl bg-slate-50 p-4">
              <h4 className="text-base font-semibold text-slateNavy">{section.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-steel">{section.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
