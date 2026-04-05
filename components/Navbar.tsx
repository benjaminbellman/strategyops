"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "What I Do", href: "#capabilities" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Artifacts", href: "#artifacts" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight text-white">
          <span className="text-gold">S</span>trategyOps
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://calendly.com/bbellman95"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-gold text-navy text-sm font-semibold rounded hover:bg-gold-dark transition-colors"
          >
            Book a Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-navy/98 backdrop-blur-md border-t border-border px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-text-muted hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://calendly.com/bbellman95"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2.5 bg-gold text-navy text-sm font-semibold rounded hover:bg-gold-dark transition-colors"
          >
            Book a Call
          </a>
        </div>
      )}
    </nav>
  );
}
