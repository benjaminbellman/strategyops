const principles = [
  "Clarity beats speed",
  "Systems > heroics",
  "Data informs — it doesn't dictate",
  "Structure creates freedom",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-navy-light">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              The operator behind
              <br />
              <span className="text-gold">the systems.</span>
            </h2>
            <div className="mt-8 space-y-4 text-text-secondary leading-relaxed">
              <p>
                I&apos;m a Revenue Operations leader with 8+ years of experience
                building financial and operational systems that connect strategic
                planning with go-to-market execution. Currently Director of
                Revenue Operations at Authorium, where I&apos;ve helped drive
                482% three-year growth and a 2025 Inc. 5000 ranking (#882
                nationally).
              </p>
              <p>
                My work sits at the intersection of GTM strategy, financial
                modeling, and operational infrastructure. I design the reporting
                systems, forecasting engines, and process frameworks that allow
                leadership teams to scale predictably &mdash; from OKR
                dashboards tracking 25-member GTM teams to operating financial
                models integrating ARR, pipeline, retention, and Rule of 40
                metrics for Series B forecasting.
              </p>
              <p>
                Fluent in SQL, Python, Salesforce, and Excel. Equally comfortable
                presenting financial models to investors or optimizing
                cross-functional workflows. Based in San Francisco.
              </p>
            </div>
          </div>

          {/* Principles */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-text-muted">
              Principles I Operate By
            </h3>
            <div className="space-y-4">
              {principles.map((p) => (
                <div
                  key={p}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border bg-navy glow-border"
                >
                  <span className="text-gold text-lg">◆</span>
                  <span className="text-white font-medium">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
