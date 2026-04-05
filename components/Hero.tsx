import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  const stats = [
    { value: "8+", label: "Years in SaaS Operations" },
    { value: "482%", label: "Three-Year Growth Led" },
    { value: "35%", label: "Win Rate Improvement" },
    { value: "$20M+", label: "ARR Modeled for Series A/B" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy">
      {/* Decorative grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gold glow blob — top left */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />

      {/* Slate glow blob — bottom right */}
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-slate-500/5 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 py-24 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm text-text-muted mb-8">
          <span className="w-2 h-2 rounded-full bg-gold" />
          STRATEGY &amp; REVENUE OPERATIONS
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
          Where Revenue,
          <br />
          Finance,
          <br />
          and Product{" "}
          <span className="text-gold">
            Finally
            <br />
            Connect.
          </span>
        </h1>

        {/* Subtext */}
        <p className="mt-8 text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          Most Series A &amp; B SaaS companies don&apos;t have a revenue problem
          &mdash; they have a systems problem. I design the operating models,
          forecasting engines, and cross-functional alignment frameworks that
          allow leadership teams to scale predictably.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://calendly.com/bbellman95"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-navy bg-gold rounded hover:bg-gold-dark transition-all duration-300"
          >
            Schedule a Strategy Session
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#artifacts"
            className="px-7 py-3.5 text-sm font-medium border border-border text-white rounded hover:border-border-hover transition-all duration-300 text-center"
          >
            See Operational Frameworks
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl border border-border glow-border"
            >
              <div className="text-3xl md:text-4xl font-bold text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown className="w-5 h-5 text-text-muted animate-bounce" />
      </div>
    </section>
  );
}
