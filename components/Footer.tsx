export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-lg font-bold text-white">StrategyOps</p>
          <p className="text-sm text-text-muted mt-1">
            Where operations become strategic advantage.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com/in/benbellman"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-white transition-colors text-sm"
          >
            LinkedIn
          </a>
          <a
            href="mailto:bbellman95@gmail.com"
            className="text-text-muted hover:text-white transition-colors text-sm"
          >
            Email
          </a>
          <a
            href="https://calendly.com/bbellman95"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-white transition-colors text-sm"
          >
            Calendly
          </a>
        </div>
        <p className="text-xs text-text-muted">
          &copy; 2026 StrategyOps. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
