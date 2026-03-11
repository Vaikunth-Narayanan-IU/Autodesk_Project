export type SegmentName =
  | "Mobility"
  | "Consumer Products"
  | "Building Products & Fabrication";

export interface SegmentOpportunity {
  name: SegmentName;
  strategicRelevance: number;
  partnershipFit: number;
  brandOpportunity: number;
  capabilityAlignment: string;
  activationTheme: string;
  rationale: string;
}

export interface NarrativeMap {
  olympicTheme: string;
  industryNeed: string;
  autodeskCapability: string;
  businessRelevance: string;
  segment: SegmentName;
}

export interface SegmentKpi {
  segment: SegmentName;
  awareness: number;
  consideration: number;
  executiveEngagement: number;
  partnerActivity: number;
  storyResonance: number;
  pipelineInfluence: number;
}

export interface ActivationIdea {
  name: string;
  segment: SegmentName;
  easeOfExecution: number;
  strategicImpact: number;
  rationale: string;
  expectedOutcome: string;
}

export interface Recommendation {
  title: string;
  priority: "High" | "Medium" | "Selective";
  whyItMatters: string;
  expectedEffect: string;
  impactedKpis: Array<keyof Omit<SegmentKpi, "segment">>;
}
