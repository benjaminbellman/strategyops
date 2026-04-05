import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StrategyOps — Strategy & Revenue Operations",
  description:
    "Where Revenue, Finance, and Product Finally Connect. Operating models, forecasting engines, and cross-functional alignment for Series A & B SaaS companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
