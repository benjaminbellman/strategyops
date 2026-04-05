import { Target, CircleAlert, GitBranch, TrendingDown, Crosshair } from "lucide-react";

const items = [
  { icon: Target, text: "Scaling from $2M to $50M ARR" },
  { icon: Crosshair, text: "Preparing for Series A or B fundraising" },
  { icon: CircleAlert, text: "Struggling with fragmented revenue forecasting" },
  { icon: GitBranch, text: "Engineering teams overloaded without delivery predictability" },
  { icon: TrendingDown, text: "GTM motion unclear or attribution unreliable" },
];

export default function BuiltFor() {
  return (
    <section className="relative py-24 px-6 bg-navy overflow-hidden">
      {/* Decorative grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Built for{" "}
          <span className="text-gold">Founder-Led SaaS Companies</span>
        </h2>
        <div className="mt-10 space-y-4 text-left max-w-2xl mx-auto">
          {items.map((item) => (
            <div key={item.text} className="flex items-start gap-3">
              <item.icon className="w-4 h-4 text-gold mt-1 shrink-0" />
              <span className="text-text-secondary text-lg">{item.text}</span>
            </div>
          ))}
        </div>
        <p className="mt-10 text-text-muted italic max-w-xl mx-auto">
          I work best where complexity is rising faster than structure &mdash;
          and leadership needs clarity, not noise.
        </p>
      </div>
    </section>
  );
}
