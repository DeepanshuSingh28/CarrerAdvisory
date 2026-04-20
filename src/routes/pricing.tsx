import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — ABC Career AI" },
      { name: "description", content: "Simple, transparent pricing for the AI career advisor. Start free, upgrade when you're ready." },
      { property: "og:title", content: "Pricing — ABC Career AI" },
      { property: "og:description", content: "Simple, transparent pricing." },
    ],
  }),
  component: PricingPage,
});

const tiers = [
  {
    n: "Starter", p: "$0", sub: "/ forever",
    d: "Map your career and try the basics.",
    f: ["AI Career Map", "Resume scan + score", "5 tailored rewrites / mo", "Community access"],
    cta: "Start free", featured: false,
  },
  {
    n: "Pro", p: "$24", sub: "/ month",
    d: "For active job seekers ready to move.",
    f: ["Unlimited resume rewrites", "24/7 voice interview coach", "Application autopilot", "Live US salary intel", "Negotiation copilot"],
    cta: "Start 7-day trial", featured: true,
  },
  {
    n: "Executive", p: "$79", sub: "/ month",
    d: "For senior roles, equity, and C-suite moves.",
    f: ["Everything in Pro", "Equity & comp modeling", "1:1 human mentor match", "Confidential search mode", "Priority US-based support"],
    cta: "Talk to us", featured: false,
  },
];

function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Pricing</span>
        <h1 className="mt-4 font-display text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
          Pay for the <span className="text-gradient">offer.</span> Not the wait.
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Start free. Upgrade only when you're ready to move. No annual lock-in.
        </p>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-5 items-stretch">
        {tiers.map((t) => (
          <div
            key={t.n}
            className={`bento-card p-8 flex flex-col ${t.featured ? "shimmer-border shadow-glow border-primary/40 scale-[1.02]" : "bento-card-hover"}`}
          >
            {t.featured && (
              <span className="self-start text-[10px] font-bold uppercase tracking-widest bg-[var(--gradient-primary)] text-primary-foreground rounded-full px-2.5 py-1 mb-4">
                Most popular
              </span>
            )}
            <h3 className="font-display text-2xl font-bold">{t.n}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t.d}</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-display text-5xl font-bold">{t.p}</span>
              <span className="text-muted-foreground text-sm">{t.sub}</span>
            </div>
            <ul className="mt-6 space-y-3 flex-1">
              {t.f.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/"
              className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                t.featured
                  ? "bg-foreground text-background hover:scale-[1.02]"
                  : "border border-border bg-surface hover:bg-accent"
              }`}
            >
              {t.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
