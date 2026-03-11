"use client";

import { ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import { activations } from "@/data/data";
import { SectionHeader } from "@/components/SectionHeader";

interface TooltipPayload {
  payload: {
    name: string;
    segment: string;
    easeOfExecution: number;
    strategicImpact: number;
    rationale: string;
    expectedOutcome: string;
  };
}

function MatrixTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const point = payload[0].payload;
  return (
    <div className="max-w-xs rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-lg">
      <p className="font-semibold text-slateNavy">{point.name}</p>
      <p className="mt-1 font-medium text-steel">{point.segment}</p>
      <p className="mt-2 leading-relaxed text-steel">{point.rationale}</p>
      <p className="mt-2 text-slateNavy">
        <span className="font-semibold">Expected Outcome:</span> {point.expectedOutcome}
      </p>
    </div>
  );
}

export function ActivationMatrix() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Activation Prioritization Matrix"
        title="Balance Strategic Impact Against Execution Practicality"
        description="Potential LA28 activation ideas are mapped by ease of execution and strategic impact to guide portfolio sequencing."
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="h-[420px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 24, right: 30, bottom: 30, left: 15 }}>
              <XAxis
                type="number"
                dataKey="easeOfExecution"
                name="Ease of Execution"
                domain={[40, 100]}
                tick={{ fill: "#475569", fontSize: 12 }}
                label={{ value: "Ease of Execution", position: "insideBottom", offset: -10, fill: "#334155" }}
              />
              <YAxis
                type="number"
                dataKey="strategicImpact"
                name="Strategic Impact"
                domain={[60, 100]}
                tick={{ fill: "#475569", fontSize: 12 }}
                label={{ value: "Strategic Impact", angle: -90, position: "insideLeft", fill: "#334155" }}
              />
              <ZAxis range={[80, 320]} />
              <Tooltip content={<MatrixTooltip />} cursor={{ strokeDasharray: "4 4" }} />
              <Scatter data={activations} fill="#0f766e" fillOpacity={0.9} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid gap-2 text-xs text-steel sm:grid-cols-2 lg:grid-cols-3">
          {activations.map((item) => (
            <p key={item.name} className="rounded-lg bg-slate-50 px-3 py-2">
              <span className="font-semibold text-slateNavy">{item.name}:</span> {item.segment}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
