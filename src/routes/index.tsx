import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Sparkles, Brain, Target, Zap, Compass, TrendingUp,
  MessageSquare, FileText, Briefcase, Star, Check
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABC — Your AI Career Advisor" },
      { name: "description", content: "Map your skills. Discover roles. Land the offer. ABC is the AI career coach built for the modern US workforce." },
      { property: "og:title", content: "ABC — Your AI Career Advisor" },
      { property: "og:description", content: "Map your skills. Discover roles. Land the offer." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative">
      <Hero />
      <Logos />
      <BentoGrid />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </div>
  );
}

/* ------------------------- HERO ------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-mesh">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-20 md:pt-32 md:pb-28 text-center">
        <div
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground mb-8 shimmer-border"
          style={{ animation: "var(--animate-fade-up)" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          New · Live AI coach for US job seekers
        </div>

        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight max-w-4xl mx-auto"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.1s" }}
        >
          Your career,
          <br />
          <span className="text-gradient">decoded by AI.</span>
        </h1>

        <p
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.2s" }}
        >
          ABC analyzes your skills, ambitions, and the live US job market — then coaches you through every move, from resume to offer.
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.3s" }}
        >
          <Link
            to="/start"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-semibold shadow-elevated hover:scale-[1.02] transition-transform"
          >
            Start your career map
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/features"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold hover:bg-accent transition-colors"
          >
            See how it works
          </Link>
        </div>

        <p
          className="mt-6 text-xs text-muted-foreground"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.4s" }}
        >
          Free 7-day trial · No credit card · Cancel anytime
        </p>

        {/* Floating product preview card */}
        <div
          className="relative mt-20 mx-auto max-w-4xl"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.5s" }}
        >
          <div className="absolute -inset-4 bg-[var(--gradient-primary)] rounded-3xl opacity-30 blur-3xl" />
          <div className="relative bento-card shadow-elevated p-6 md:p-8 text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="h-3 w-3 rounded-full bg-destructive/60" />
              <span className="h-3 w-3 rounded-full bg-amber-500/60" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/60" />
              <span className="ml-3 text-xs text-muted-foreground font-mono">abc.ai/coach</span>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <MiniStat icon={<Target className="h-4 w-4" />} label="Match score" value="94%" />
              <MiniStat icon={<TrendingUp className="h-4 w-4" />} label="Salary lift" value="+38%" />
              <MiniStat icon={<Briefcase className="h-4 w-4" />} label="Open roles" value="1,284" />
            </div>
            <div className="mt-5 rounded-xl bg-surface p-4 border border-border">
              <p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground">ABC:</span> Based on your React + product taste, here are 3 senior PM roles in NYC paying $180k+ that close this week. Want me to draft tailored resumes?</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface border border-border p-4">
      <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase tracking-wider">
        {icon}
        {label}
      </div>
      <div className="mt-2 font-display text-2xl font-bold">{value}</div>
    </div>
  );
}

/* ------------------------- LOGOS ------------------------- */
function Logos() {
  const logos = ["Stanford", "Harvard", "Google", "Meta", "Stripe", "Airbnb", "Notion", "Y Combinator"];
  return (
    <section className="border-y border-border/60 bg-surface/40 py-10 overflow-hidden">
      <p className="text-center text-xs font-medium text-muted-foreground uppercase tracking-[0.2em] mb-6">
        Trusted by professionals from
      </p>
      <div className="relative">
        <div className="flex gap-16 whitespace-nowrap" style={{ animation: "var(--animate-marquee)" }}>
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className="font-display text-2xl font-bold text-muted-foreground/60 hover:text-foreground transition-colors">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- BENTO ------------------------- */
function BentoGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What ABC does</span>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">
          Everything your career coach should be — <span className="text-gradient">and never sleeps.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5 auto-rows-[minmax(180px,auto)]">
        {/* Big card */}
        <BentoCard className="md:col-span-4 md:row-span-2 p-8 flex flex-col justify-between bg-mesh">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Brain className="h-4 w-4" />
            AI Career Map
          </div>
          <div>
            <h3 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              A living map of <span className="text-gradient">where your career can go.</span>
            </h3>
            <p className="mt-3 text-muted-foreground max-w-md">
              Drop your resume. ABC reverse-engineers your strengths, simulates 12-month outcomes, and shows the highest-leverage next moves.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Senior PM", "Solutions Eng", "AI Product Lead", "Founder"].map((r) => (
              <span key={r} className="rounded-full bg-surface border border-border px-3 py-1.5 text-xs font-medium">{r}</span>
            ))}
          </div>
        </BentoCard>

        <BentoCard className="md:col-span-2 p-6">
          <Compass className="h-6 w-6 text-primary mb-3" style={{ animation: "var(--animate-float)" }} />
          <h3 className="font-display text-xl font-semibold">Real-time market intel</h3>
          <p className="text-sm text-muted-foreground mt-2">Live US salary data from 2M+ postings, refreshed hourly.</p>
        </BentoCard>

        <BentoCard className="md:col-span-2 p-6 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--gradient-primary)] opacity-30 blur-2xl" style={{ animation: "var(--animate-glow-pulse)" }} />
          <Zap className="h-6 w-6 text-primary mb-3" />
          <h3 className="font-display text-xl font-semibold">Instant resume rewrite</h3>
          <p className="text-sm text-muted-foreground mt-2">Tailored to each role in seconds, ATS-optimized.</p>
        </BentoCard>

        <BentoCard className="md:col-span-3 p-6">
          <MessageSquare className="h-6 w-6 text-primary mb-3" />
          <h3 className="font-display text-xl font-semibold">24/7 interview rehearsal</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Practice behavioral, system design, and case interviews with an AI that calibrates to FAANG and top US startups.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="rounded-md bg-primary/10 text-primary px-2 py-1 font-medium">+ Voice mode</span>
            <span className="rounded-md bg-surface border border-border px-2 py-1 text-muted-foreground">+ Live transcript</span>
          </div>
        </BentoCard>

        <BentoCard className="md:col-span-3 p-6 bg-foreground text-background">
          <FileText className="h-6 w-6 mb-3 opacity-90" />
          <h3 className="font-display text-xl font-semibold">Offer negotiation copilot</h3>
          <p className="text-sm opacity-70 mt-2">
            Benchmarked against your level, location, and equity stage. ABC scripts the email so you don't have to.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold opacity-90">
            Avg. uplift +$24,000 <ArrowRight className="h-3 w-3" />
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

function BentoCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bento-card bento-card-hover ${className}`}>{children}</div>;
}

/* ------------------------- HOW ------------------------- */
function HowItWorks() {
  const steps = [
    { n: "01", t: "Tell ABC about you", d: "Resume, LinkedIn, or just a 60-second voice note. ABC builds your career graph." },
    { n: "02", t: "Get your map", d: "See realistic 6, 12, and 24-month paths with salary, demand, and effort scored." },
    { n: "03", t: "Move with a coach", d: "ABC drafts applications, runs mock interviews, and negotiates your offer." },
  ];
  return (
    <section className="bg-surface/40 border-y border-border/60 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">How it works</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">Three steps. One unfair advantage.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((s) => (
            <div key={s.n} className="bento-card bento-card-hover p-8">
              <div className="font-display text-5xl font-bold text-gradient mb-6">{s.n}</div>
              <h3 className="font-display text-xl font-semibold">{s.t}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- TESTIMONIALS ------------------------- */
function Testimonials() {
  const items = [
    { q: "Landed a $215k Senior PM role at a YC unicorn in 6 weeks. ABC literally rewrote my career.", n: "Maya R.", r: "Senior PM, San Francisco" },
    { q: "I'd been stuck for 2 years. ABC's career map showed me a pivot into AI sales engineering I'd never considered.", n: "Devon K.", r: "Solutions Engineer, Austin" },
    { q: "The negotiation copilot got me +$28k I would've left on the table.", n: "Priya S.", r: "Product Designer, NYC" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Real moves</span>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">Careers, accelerated.</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {items.map((t, i) => (
          <div key={i} className="bento-card bento-card-hover p-7">
            <div className="flex gap-0.5 mb-4">
              {[...Array(5)].map((_, k) => <Star key={k} className="h-4 w-4 fill-primary text-primary" />)}
            </div>
            <p className="font-display text-lg leading-snug">"{t.q}"</p>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="font-semibold text-sm">{t.n}</p>
              <p className="text-xs text-muted-foreground">{t.r}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------- CTA ------------------------- */
function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl bg-foreground text-background p-12 md:p-20 text-center">
        <div className="absolute inset-0 bg-mesh opacity-30" />
        <div className="relative">
          <Sparkles className="h-8 w-8 mx-auto mb-4 opacity-80" />
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-[1.05]">
            Stop guessing your next move.
          </h2>
          <p className="mt-5 text-lg opacity-70 max-w-xl mx-auto">
            Join thousands of US professionals using ABC to take the next step with confidence.
          </p>
          <Link
            to="/start"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-background text-foreground px-7 py-3.5 text-sm font-semibold hover:scale-[1.02] transition-transform"
          >
            Start free <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-6 flex items-center justify-center gap-5 text-xs opacity-70">
            <span className="inline-flex items-center gap-1"><Check className="h-3 w-3" /> 7-day free trial</span>
            <span className="inline-flex items-center gap-1"><Check className="h-3 w-3" /> Cancel anytime</span>
            <span className="inline-flex items-center gap-1"><Check className="h-3 w-3" /> US-based support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
