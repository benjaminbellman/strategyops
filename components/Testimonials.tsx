import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Ben was the first employee of Sungage's West Coast office and pioneered a strong collaborative team atmosphere. He was very knowledgeable of our product offerings and was a key person to the company's success in CA. His passion for data pursued him to complete a certification in analytics and he applied everything he learned to various ad-hoc requests for the company. He was a great teammate, excellent communicator, and leader.",
    name: "Monica Vélez",
    role: "Renewable Energy Consulting",
    company: "Sungage",
  },
  {
    quote:
      "Ben made invaluable contributions to several of CellAgri's data analysis needs. He helped me in the extraction of customer data for remarketing effort purposes, with the goal to convert freemium users. He analyzed our data from our proprietary database, and using PivotTables amongst other tools in Excel, tracked the evolution of the number of job openings in the cellular agriculture industry. He provided me with insights of the growing occupations within the industry in detail and with great data visualization techniques.",
    name: "Ahmed Khan",
    role: "MPhil Bioscience Enterprise",
    company: "Cambridge University | CellAgri",
  },
  {
    quote:
      "Ben worked on a couple of projects for my company. He was fast, accurate and professional. I highly recommend!",
    name: "Matt Going",
    role: "Founder",
    company: "Entrepreneur",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 px-6 bg-navy overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-sm font-medium tracking-wider uppercase mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">What clients say</h2>
          <p className="mt-4 text-text-muted">
            Feedback from leaders I&apos;ve partnered with across analytics,
            operations, and strategic projects.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-2xl border border-border bg-navy-light glow-border flex flex-col"
            >
              <Quote className="w-8 h-8 text-gold/30 mb-4" />
              <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-border">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-xs text-text-muted">{t.role}</p>
                <p className="text-xs text-gold">{t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
