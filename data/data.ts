import {
  ActivationIdea,
  NarrativeMap,
  Recommendation,
  SegmentKpi,
  SegmentOpportunity,
} from "@/data/types";

export const segments: SegmentOpportunity[] = [
  {
    name: "Mobility",
    strategicRelevance: 92,
    partnershipFit: 88,
    brandOpportunity: 90,
    capabilityAlignment:
      "Advanced design simulation, lightweight engineering, digital prototyping",
    activationTheme: "Future Mobility Systems for Global Events",
    rationale:
      "LA28 provides a visible platform to connect transportation resilience, energy efficiency, and performance engineering to Autodesk's manufacturing narrative.",
  },
  {
    name: "Consumer Products",
    strategicRelevance: 78,
    partnershipFit: 81,
    brandOpportunity: 84,
    capabilityAlignment:
      "Rapid ideation, product iteration, and manufacturable design workflows",
    activationTheme: "From Concept to Fan-Ready Product",
    rationale:
      "Event-driven merchandise and athlete-adjacent product stories create high-frequency touchpoints that can elevate Autodesk's relevance with design-forward product teams.",
  },
  {
    name: "Building Products & Fabrication",
    strategicRelevance: 94,
    partnershipFit: 91,
    brandOpportunity: 89,
    capabilityAlignment:
      "Integrated BIM-to-fabrication workflows and industrialized construction planning",
    activationTheme: "Sustainable Venues, Industrialized Delivery",
    rationale:
      "Olympic-scale venues and infrastructure timing pressures align with Autodesk's strengths in prefabrication, coordination, and lifecycle design execution.",
  },
];

export const narratives: NarrativeMap[] = [
  {
    olympicTheme: "Sustainable venues",
    industryNeed: "Prefabrication and design efficiency",
    autodeskCapability: "Construction cloud + fabrication coordination tools",
    businessRelevance:
      "Strengthens engagement with building products leaders pursuing faster, lower-carbon delivery.",
    segment: "Building Products & Fabrication",
  },
  {
    olympicTheme: "Mobility infrastructure",
    industryNeed: "Lightweight engineering and simulation",
    autodeskCapability: "Manufacturing design and performance simulation stack",
    businessRelevance:
      "Creates a credible mobility innovation narrative tied to measurable engineering value.",
    segment: "Mobility",
  },
  {
    olympicTheme: "Fan merchandise and product drops",
    industryNeed: "Rapid prototyping and iteration velocity",
    autodeskCapability: "Fusion-style integrated product development workflows",
    businessRelevance:
      "Positions Autodesk as the design-to-manufacture backbone for high-tempo consumer product cycles.",
    segment: "Consumer Products",
  },
  {
    olympicTheme: "Accessible Paralympic design",
    industryNeed: "Human-centered product and environment engineering",
    autodeskCapability: "Generative design and inclusive modeling workflows",
    businessRelevance:
      "Expands executive-level relevance by linking innovation to inclusion and usability outcomes.",
    segment: "Consumer Products",
  },
  {
    olympicTheme: "Venue retrofit and legacy planning",
    industryNeed: "Lifecycle visibility from build to operations",
    autodeskCapability: "Digital twin and asset performance integration",
    businessRelevance:
      "Improves long-term strategic credibility with infrastructure and building-product partners.",
    segment: "Building Products & Fabrication",
  },
  {
    olympicTheme: "High-performance operations",
    industryNeed: "Scenario planning under complex constraints",
    autodeskCapability: "Cloud collaboration and simulation-informed decision support",
    businessRelevance:
      "Reinforces Autodesk's role as a strategic platform for cross-functional operational decision making.",
    segment: "Mobility",
  },
];

export const kpis: SegmentKpi[] = [
  {
    segment: "Mobility",
    awareness: 82,
    consideration: 75,
    executiveEngagement: 88,
    partnerActivity: 79,
    storyResonance: 86,
    pipelineInfluence: 74,
  },
  {
    segment: "Consumer Products",
    awareness: 77,
    consideration: 72,
    executiveEngagement: 70,
    partnerActivity: 73,
    storyResonance: 81,
    pipelineInfluence: 68,
  },
  {
    segment: "Building Products & Fabrication",
    awareness: 85,
    consideration: 80,
    executiveEngagement: 90,
    partnerActivity: 84,
    storyResonance: 87,
    pipelineInfluence: 78,
  },
];

export const activations: ActivationIdea[] = [
  {
    name: "Mobility Innovation Roundtable",
    segment: "Mobility",
    easeOfExecution: 70,
    strategicImpact: 92,
    rationale:
      "Executive forum with OEM and supplier leaders to translate Olympic mobility challenges into product and manufacturing opportunities.",
    expectedOutcome:
      "Higher executive engagement and stronger qualified enterprise conversations in mobility accounts.",
  },
  {
    name: "Sustainable Manufacturing Showcase",
    segment: "Building Products & Fabrication",
    easeOfExecution: 64,
    strategicImpact: 94,
    rationale:
      "Demonstrate low-carbon design and prefabrication outcomes through LA28 venue and infrastructure narratives.",
    expectedOutcome:
      "Improved brand relevance in building products strategy discussions and expanded partner activity.",
  },
  {
    name: "Sports Infrastructure Executive Forum",
    segment: "Building Products & Fabrication",
    easeOfExecution: 58,
    strategicImpact: 89,
    rationale:
      "Invite infrastructure decision-makers to discuss delivery risk, schedule confidence, and lifecycle performance.",
    expectedOutcome:
      "Increased consideration among high-value infrastructure and fabrication stakeholders.",
  },
  {
    name: "Customer Story Campaign",
    segment: "Consumer Products",
    easeOfExecution: 85,
    strategicImpact: 71,
    rationale:
      "Deploy focused case stories showing how iterative design and rapid manufacturing improved product outcomes.",
    expectedOutcome:
      "Lifted awareness and story resonance across consumer product decision audiences.",
  },
  {
    name: "LA28 Co-Innovation Series",
    segment: "Mobility",
    easeOfExecution: 54,
    strategicImpact: 90,
    rationale:
      "Create co-innovation content with manufacturing partners tied to shared engineering challenges and solutions.",
    expectedOutcome:
      "Stronger partner activity and differentiated strategic positioning in target accounts.",
  },
  {
    name: "Athlete Product Design Sprint",
    segment: "Consumer Products",
    easeOfExecution: 73,
    strategicImpact: 76,
    rationale:
      "Time-boxed sprint linking athlete insights, rapid digital prototyping, and manufacturable product concepts.",
    expectedOutcome:
      "Higher consideration and practical proof points for Autodesk's product development workflows.",
  },
];

export const recommendations: Recommendation[] = [
  {
    title: "Prioritize Mobility and Building Products as flagship segments",
    priority: "High",
    whyItMatters:
      "These segments show the strongest combined fit between Olympic narratives and Autodesk's high-value enterprise capabilities.",
    expectedEffect:
      "Concentrated investment improves executive traction and creates more defensible account-level momentum.",
    impactedKpis: ["executiveEngagement", "consideration", "pipelineInfluence"],
  },
  {
    title:
      "Build storytelling around sustainable design, infrastructure, and industrial innovation",
    priority: "High",
    whyItMatters:
      "Narratives anchored in measurable outcomes outperform broad sponsorship messaging and travel better across industries.",
    expectedEffect:
      "Clearer differentiation, higher story resonance, and stronger partner collaboration opportunities.",
    impactedKpis: ["storyResonance", "awareness", "partnerActivity"],
  },
  {
    title:
      "Tie LA28 activation to downstream business signals, not just top-of-funnel visibility",
    priority: "Medium",
    whyItMatters:
      "Executive teams need evidence that partnership activity converts into strategic account progress and commercial value.",
    expectedEffect:
      "More disciplined portfolio decisions and improved confidence in scaling successful activation formats.",
    impactedKpis: ["pipelineInfluence", "executiveEngagement", "consideration"],
  },
];

export const strategyBrief = {
  headline:
    "Executive Strategy Brief: Autodesk x LA28 Manufacturing Segment Activation",
  sections: [
    {
      title: "Why LA28 Matters for Autodesk",
      body:
        "LA28 is more than a sponsorship platform; it is a credibility engine for demonstrating how design, simulation, and manufacturing innovation solve high-stakes, real-world delivery challenges.",
    },
    {
      title: "Priority Segments",
      body:
        "Mobility and Building Products & Fabrication should anchor the activation portfolio, with Consumer Products used as a high-visibility storytelling amplifier.",
    },
    {
      title: "Strongest Narratives",
      body:
        "Sustainable venue delivery, mobility system performance, and rapid product development provide the highest strategic overlap between LA28 visibility and Autodesk's core value proposition.",
    },
    {
      title: "How Success Should Be Measured",
      body:
        "Track awareness and resonance, but prioritize executive engagement, partner activity, and account pipeline influence as decision-grade KPIs.",
    },
    {
      title: "What Autodesk Should Do Next",
      body:
        "Launch a flagship mobility roundtable and sustainable manufacturing showcase in parallel, then scale the top-performing narrative formats through a quarterly co-innovation program.",
    },
  ],
};
