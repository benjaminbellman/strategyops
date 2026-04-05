import { TrendingUp, BarChart3, Layers, Shield, ChevronRight } from "lucide-react";

const capabilities = [
  {
    icon: TrendingUp,
    title: "Revenue Operations & GTM Systems",
    description:
      "End-to-end revenue architecture — from lead scoring to closed-won attribution.",
    bullets: [
      "Pipeline coverage modeling by segment & rep",
      "Forecast confidence scoring frameworks",
      "Territory & capacity modeling",
      "Sales cycle compression analysis",
    ],
    impact: "Improved forecast accuracy from ±40% variance to under 10%",
  },
  {
    icon: BarChart3,
    title: "Financial Modeling & Forecasting",
    description:
      "Board-ready models that connect operational inputs to financial outcomes.",
    bullets: [
      "3-statement integrated financial models",
      "Scenario modeling for valuation defense",
      "Burn multiple & Rule-of-40 tracking",
      "Revenue mix optimization (ARR vs ProServe)",
    ],
    impact: "Supported $18M Series B raise at 25% premium valuation",
  },
  {
    icon: Layers,
    title: "Engineering Capacity & Delivery Planning",
    description:
      "Bridging product ambition with engineering reality through structured planning.",
    bullets: [
      "Story point normalization frameworks",
      "Capacity unit modeling",
      "Feature-to-theme investment mapping",
      "Escalation tax allocation",
    ],
    impact: "Reduced release overcommitment by 35% within 2 quarters",
  },
  {
    icon: Shield,
    title: "Operational Infrastructure & Governance",
    description:
      "Building the connective tissue between strategy and execution.",
    bullets: [
      "OKR cascade alignment",
      "Committee-level accountability dashboards",
      "Decision rights clarity mapping",
      "Vendor & reseller contract rationalization",
    ],
    impact: "Reduced cross-functional execution friction across GTM & Product",
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-24 px-6 bg-navy-light overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-sm font-medium tracking-wider uppercase mb-3">
            Core Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">What I Do</h2>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Four operational pillars that transform how SaaS leadership teams
            plan, execute, and scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="p-6 rounded-2xl border border-border bg-navy hover:border-border-hover transition-all duration-300 glow-border flex flex-col"
            >
              <cap.icon className="w-5 h-5 text-gold mb-4" />
              <h3 className="text-lg font-semibold mb-2">{cap.title}</h3>
              <p className="text-sm text-text-muted mb-4">{cap.description}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {cap.bullets.map((b) => (
                  <li
                    key={b}
                    className="text-sm text-text-secondary flex items-start gap-2"
                  >
                    <ChevronRight className="w-3 h-3 text-gold mt-1 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-gold font-medium uppercase tracking-wider mb-1">
                  Impact
                </p>
                <p className="text-sm text-text-secondary">{cap.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
