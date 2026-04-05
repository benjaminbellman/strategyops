import { ArrowRight } from "lucide-react";

const artifacts = [
  {
    title: "Revenue Forecast Engine (Multi-Scenario Model)",
    description:
      "Integrated ARR growth, headcount planning, and burn projections across base / conservative / aggressive cases. Links operational inputs (quota capacity, close rates, churn) to financial outcomes.",
  },
  {
    title: "Executive Revenue Dashboard",
    description:
      "Tracks ARR by cohort, pipeline coverage by segment, win rates by rep, net retention, and expansion signals. Built for weekly executive review.",
  },
  {
    title: "Engineering Capacity Allocation Model",
    description:
      "Maps story points to themes to roadmap with delivery risk scoring and escalation load impact analysis. Provides realistic 6-month delivery forecast.",
  },
  {
    title: "Operating Cadence Architecture",
    description:
      "Visual framework of leadership operating rhythm across weekly (execution), monthly (review), and quarterly (planning) cycles. Clarifies decision rights and accountability.",
  },
];

export default function Artifacts() {
  return (
    <section id="artifacts" className="relative py-24 px-6 bg-navy overflow-hidden">
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-sm font-medium tracking-wider uppercase mb-3">
            Selected Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Operational Frameworks
          </h2>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Frameworks, models, and dashboards built across engagements &mdash;
            representative of deliverable quality and analytical depth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {artifacts.map((artifact) => (
            <div
              key={artifact.title}
              className="group p-6 rounded-2xl border border-border bg-navy-light hover:border-border-hover transition-all duration-300 glow-border"
            >
              <h3 className="text-lg font-semibold mb-3">{artifact.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed mb-4">
                {artifact.description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm text-gold font-medium group-hover:gap-3 transition-all"
              >
                Download Overview
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
