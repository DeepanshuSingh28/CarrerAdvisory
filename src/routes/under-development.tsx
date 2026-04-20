import { createFileRoute, Link } from "@tanstack/react-router";
import { Construction, ArrowLeft, Sparkles } from "lucide-react";

export const Route = createFileRoute("/under-development")({
  head: () => ({
    meta: [
      { title: "Under Development — ABC" },
      { name: "description", content: "This feature is coming soon." },
    ],
  }),
  component: UnderDev,
});

function UnderDev() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-mesh flex items-center">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative mx-auto max-w-2xl px-6 py-20 text-center">
        <div
          className="mx-auto mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--gradient-primary)] shadow-elevated"
          style={{ animation: "var(--animate-float)" }}
        >
          <Construction className="h-10 w-10 text-primary-foreground" />
        </div>

        <div
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground mb-6 shimmer-border"
          style={{ animation: "var(--animate-fade-up)" }}
        >
          <Sparkles className="h-3 w-3 text-primary" />
          Coming Soon
        </div>

        <h1
          className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.1s" }}
        >
          Sorry, we're <span className="text-gradient">under development</span> right now.
        </h1>

        <p
          className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.2s" }}
        >
          We're putting the finishing touches on your AI career map experience. Check back soon — it's going to be worth the wait.
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.3s" }}
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-semibold shadow-elevated hover:scale-[1.02] transition-transform"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to home
          </Link>
          <Link
            to="/features"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold hover:bg-accent transition-colors"
          >
            Explore features
          </Link>
        </div>
      </div>
    </section>
  );
}
