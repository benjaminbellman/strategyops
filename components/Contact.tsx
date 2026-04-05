import { Mail, Calendar } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6 bg-navy overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Let&apos;s build your
              <br />
              <span className="text-gold">operational edge.</span>
            </h2>
            <p className="mt-6 text-text-muted leading-relaxed">
              Whether you need a fractional operator, a strategic project
              partner, or just a sounding board &mdash; I&apos;d welcome the
              conversation.
            </p>
            <div className="mt-10 space-y-4">
              <a
                href="mailto:bbellman95@gmail.com"
                className="group flex items-center gap-3 text-text-secondary hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-gray-400 group-hover:text-gold transition-colors" />
                bbellman95@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/benbellman"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-text-secondary hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 text-gray-400 group-hover:text-gold transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn Profile
              </a>
              <a
                href="https://calendly.com/bbellman95"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-text-secondary hover:text-white transition-colors"
              >
                <Calendar className="w-4 h-4 text-gray-400 group-hover:text-gold transition-colors" />
                Book via Calendly
              </a>
            </div>
          </div>

          {/* Right: Calendly CTA */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-full rounded-2xl border border-border bg-navy-light p-8 text-center glow-border">
              <h3 className="text-xl font-semibold mb-4">
                Schedule a Conversation
              </h3>
              <p className="text-text-muted text-sm mb-6">
                Pick a time that works for you. 30-minute strategy sessions
                available.
              </p>
              <a
                href="https://calendly.com/bbellman95"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-dark transition-colors"
              >
                Open Calendly
                <Calendar className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
