import { Briefcase, Target, Wrench, BarChart3 } from "lucide-react";

const models = [
  {
    icon: Briefcase,
    title: "Fractional Operator",
    description:
      "Embedded leadership across revenue, finance, and product — part-time, full impact.",
    idealFor:
      "Founder-led SaaS companies scaling $5M–$30M ARR needing embedded operating clarity.",
    duration: "Ongoing fractional engagement (1–3 days per week).",
    outcome:
      "Stabilized forecasting, clear decision rights, and cross-functional execution alignment.",
  },
  {
    icon: Target,
    title: "Strategic Advisory",
    description:
      "High-leverage consulting on specific operational challenges or growth inflection points.",
    idealFor:
      "CEOs or GTM leaders navigating growth inflection points or operational bottlenecks.",
    duration: "4–8 week structured engagement.",
    outcome:
      "Defined operating blueprint with prioritized execution roadmap.",
  },
  {
    icon: Wrench,
    title: "RevOps Buildout",
    description:
      "Design and implement revenue operations infrastructure from the ground up.",
    idealFor:
      "Teams lacking institutional-grade revenue infrastructure.",
    duration: "6–12 week implementation sprint.",
    outcome:
      "Fully instrumented revenue engine with reliable reporting and forecast confidence.",
  },
  {
    icon: BarChart3,
    title: "Fundraising Modeling Support",
    description:
      "Build investor-ready financial models and operational narratives for Series A–C raises.",
    idealFor: "Companies preparing for Series A–C fundraising.",
    duration: "4–6 week modeling sprint.",
    outcome:
      "Board-ready financial model aligned to operational drivers.",
  },
];

export default function EngagementModels() {
  return (
    <section className="relative py-24 px-6 bg-navy-light overflow-hidden">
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
            Engagement Models
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">How I Engage</h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {models.map((model) => (
            <div
              key={model.title}
              className="p-6 rounded-2xl border border-border bg-navy hover:border-border-hover transition-all duration-300 glow-border flex flex-col"
            >
              <model.icon className="w-5 h-5 text-gold mb-4" />
              <h3 className="text-xl font-bold mb-3">{model.title}</h3>
              <p className="text-sm text-text-muted mb-6">
                {model.description}
              </p>
              <div className="space-y-4 flex-1">
                <div>
                  <p className="text-xs text-gold font-medium uppercase tracking-wider mb-1">
                    Ideal For
                  </p>
                  <p className="text-sm text-text-secondary">
                    {model.idealFor}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gold font-medium uppercase tracking-wider mb-1">
                    Typical Duration
                  </p>
                  <p className="text-sm text-text-secondary">
                    {model.duration}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gold font-medium uppercase tracking-wider mb-1">
                    Primary Outcome
                  </p>
                  <p className="text-sm text-text-secondary">
                    {model.outcome}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-text-muted text-sm italic">
          Engagements structured around defined scope and measurable outcomes.
        </p>
      </div>
    </section>
  );
}
