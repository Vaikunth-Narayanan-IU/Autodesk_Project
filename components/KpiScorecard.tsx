"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Radar,
  RadarChart,
  PolarAngleAxis,
  PolarGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { kpis } from "@/data/data";
import { SegmentKpi } from "@/data/types";
import { SectionHeader } from "@/components/SectionHeader";

type SortKey = keyof SegmentKpi;

const metricLabels: Record<keyof Omit<SegmentKpi, "segment">, string> = {
  awareness: "Awareness",
  consideration: "Consideration",
  executiveEngagement: "Executive Engagement",
  partnerActivity: "Partner Activity",
  storyResonance: "Industry Story Resonance",
  pipelineInfluence: "Account Pipeline Influence",
};

const radarData = [
  "awareness",
  "consideration",
  "executiveEngagement",
  "partnerActivity",
  "storyResonance",
  "pipelineInfluence",
].map((metric) => {
  const typedMetric = metric as keyof Omit<SegmentKpi, "segment">;
  return {
    metric: metricLabels[typedMetric],
    ...kpis.reduce<Record<string, number>>((acc, entry) => {
      acc[entry.segment] = entry[typedMetric];
      return acc;
    }, {}),
  };
});

export function KpiScorecard() {
  const [sortKey, setSortKey] = useState<SortKey>("executiveEngagement");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const sortedKpis = useMemo(() => {
    const sorted = [...kpis].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === "string" || typeof bVal === "string") {
        return String(aVal).localeCompare(String(bVal));
      }
      return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  }, [sortDirection, sortKey]);

  const updateSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDirection((current) => (current === "desc" ? "asc" : "desc"));
      return;
    }
    setSortKey(key);
    setSortDirection("desc");
  };

  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Brand Impact KPI Scorecard"
        title="Executive Readout on Segment Momentum"
        description="Mock KPI values illustrate how LA28 activation can influence top-of-funnel visibility and downstream business engagement."
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-slateNavy">Segment KPI Radar</h3>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="72%">
                <PolarGrid stroke="#cbd5e1" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#475569", fontSize: 11 }} />
                <Radar
                  dataKey="Mobility"
                  stroke="#0f766e"
                  fill="#0f766e"
                  fillOpacity={0.22}
                  strokeWidth={2}
                />
                <Radar
                  dataKey="Consumer Products"
                  stroke="#0369a1"
                  fill="#0369a1"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Radar
                  dataKey="Building Products & Fabrication"
                  stroke="#334155"
                  fill="#334155"
                  fillOpacity={0.16}
                  strokeWidth={2}
                />
                <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: "12px" }} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-slateNavy">Comparative KPI Bars</h3>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={kpis} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />
                <XAxis dataKey="segment" tick={{ fill: "#334155", fontSize: 11 }} />
                <YAxis domain={[50, 100]} tick={{ fill: "#334155", fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="awareness" fill="#0f766e" radius={[6, 6, 0, 0]} />
                <Bar dataKey="executiveEngagement" fill="#0369a1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="pipelineInfluence" fill="#334155" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="text-base font-semibold text-slateNavy">Sortable Segment KPI Table</h3>
          <p className="mt-1 text-sm text-steel">Click any metric header to sort and compare segment performance.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  <button onClick={() => updateSort("segment")} className="transition hover:text-slateNavy">
                    Segment
                  </button>
                </th>
                {(Object.keys(metricLabels) as Array<keyof Omit<SegmentKpi, "segment">>).map((metric) => (
                  <th key={metric} className="px-4 py-3 text-left font-semibold text-slate-700">
                    <button onClick={() => updateSort(metric)} className="transition hover:text-slateNavy">
                      {metricLabels[metric]}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedKpis.map((row) => (
                <tr key={row.segment} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium text-slateNavy">{row.segment}</td>
                  <td className="px-4 py-3 text-steel">{row.awareness}</td>
                  <td className="px-4 py-3 text-steel">{row.consideration}</td>
                  <td className="px-4 py-3 text-steel">{row.executiveEngagement}</td>
                  <td className="px-4 py-3 text-steel">{row.partnerActivity}</td>
                  <td className="px-4 py-3 text-steel">{row.storyResonance}</td>
                  <td className="px-4 py-3 text-steel">{row.pipelineInfluence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
