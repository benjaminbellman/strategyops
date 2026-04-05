"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const caseStudies = [
  {
    category: "Financial Modeling",
    title: "Built Series B Financial Model & Investor Deck",
    context:
      "A $12M ARR Series A SaaS company approaching its Series B with 18-month runway and fragmented forecasting across 6 different spreadsheets owned by sales, finance, and product. No cohesive financial narrative existed for investors.",
    breakdown:
      "The CEO couldn't answer basic diligence questions: 'What's your path to profitability?' or 'How does headcount tie to ARR growth?' Revenue projections ranged wildly depending on who you asked.",
    systems:
      "Built a unified 3-statement financial model integrating ARR growth curves, cohort retention, sales capacity planning, and burn multiple scenarios. Linked operational inputs (headcount plans, quota per rep, sales cycle length) directly to P&L outcomes. Created a scenario framework: Conservative (40% ARR growth), Base (65%), Aggressive (90%). Designed an investor deck that told a clear growth story grounded in unit economics and addressable market penetration.",
    outcome:
      "The model became the central artifact for 32 investor meetings. Leadership could defend assumptions with data and demonstrate operational discipline. Board gained visibility into cash burn vs. growth tradeoffs.",
    impact:
      "Closed $18M Series B at $110M valuation (25% above initial target); model remains in use 18 months later.",
  },
  {
    category: "Engineering Planning",
    title: "Designed 6-Month Engineering Capacity Roadmap",
    context:
      "Engineering teams were overcommitting to feature delivery with no structured capacity planning, leading to consistent missed deadlines and team burnout.",
    breakdown:
      "Product and engineering operated with different assumptions about velocity. No shared framework existed for prioritizing features against maintenance and tech debt.",
    systems:
      "Built a capacity unit model normalizing story points across teams. Created feature-to-theme investment mapping with escalation tax allocation. Implemented delivery risk scoring for realistic 6-month forecasting.",
    outcome:
      "Leadership gained predictable delivery timelines. Product could make informed tradeoffs between new features and infrastructure work.",
    impact:
      "Reduced release overcommitment by 35% within 2 quarters.",
  },
  {
    category: "Revenue Operations",
    title: "Rebuilt Pipeline Attribution & SQO Forecasting Model",
    context:
      "GTM team lacked reliable pipeline attribution, making it impossible to understand which channels drove revenue and how to forecast sales-qualified opportunities.",
    breakdown:
      "Multiple systems (Salesforce, HubSpot, spreadsheets) each told a different story about pipeline health. Win rates varied 3x depending on the data source.",
    systems:
      "Rebuilt attribution from source-of-truth data. Created pipeline coverage modeling by segment and rep. Implemented forecast confidence scoring frameworks with sales cycle compression analysis.",
    outcome:
      "Single source of truth for pipeline health. Leadership could confidently forecast revenue and allocate resources to highest-performing channels.",
    impact:
      "Improved forecast accuracy from ±40% variance to under 10%.",
  },
  {
    category: "Operational Governance",
    title: "Managed Reseller & Contract Ecosystem During Org Transition",
    context:
      "During a major organizational transition, the company's reseller and contract ecosystem was at risk of fragmenting, threatening revenue continuity.",
    breakdown:
      "Decision rights were unclear. Multiple stakeholders had overlapping authority over vendor relationships with no accountability framework.",
    systems:
      "Implemented OKR cascade alignment across departments. Built committee-level accountability dashboards. Created decision rights clarity mapping and vendor contract rationalization framework.",
    outcome:
      "Smooth transition with zero revenue disruption. Clear governance structure that scaled with the organization.",
    impact:
      "Reduced cross-functional execution friction across GTM & Product.",
  },
];

export default function CaseStudies() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="case-studies" className="relative py-24 px-6 bg-navy overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute bottom-0 -left-32 w-96 h-96 bg-slate-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-sm font-medium tracking-wider uppercase mb-3">
            Proven Results
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Case Studies</h2>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Selected engagements demonstrating structured problem-solving and
            measurable operational impact.
          </p>
        </div>

        <div className="space-y-4">
          {caseStudies.map((cs, i) => (
            <div
              key={cs.title}
              className="rounded-2xl border border-border bg-navy-light overflow-hidden glow-border transition-all duration-300"
            >
              <button
                onClick={() =>
                  setExpandedIndex(expandedIndex === i ? null : i)
                }
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-navy/50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-xs text-gold font-medium uppercase tracking-wider bg-gold/10 px-3 py-1 rounded-full">
                    {cs.category}
                  </span>
                  <h3 className="font-semibold text-lg">{cs.title}</h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-text-muted transition-transform duration-300 shrink-0 ${
                    expandedIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedIndex === i && (
                <div className="px-6 pb-6 space-y-6 border-t border-border pt-6">
                  <div>
                    <h4 className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">
                      Context
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {cs.context}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">
                      Structural Breakdown
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {cs.breakdown}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">
                      Systems Built
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {cs.systems}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">
                      Executive Outcome
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {cs.outcome}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-gold/5 border border-gold/20">
                    <h4 className="text-sm font-semibold text-gold uppercase tracking-wider mb-1">
                      Quantified Impact
                    </h4>
                    <p className="text-white font-medium">{cs.impact}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
