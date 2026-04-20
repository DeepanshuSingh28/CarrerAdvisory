import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/brand")({
  head: () => ({
    meta: [
      { title: "Brand Guidelines — ABC" },
      { name: "description", content: "The official ABC brand system: voice, color, typography, logo, and motion." },
      { property: "og:title", content: "ABC Brand Guidelines" },
      { property: "og:description", content: "Voice, color, typography, logo, and motion principles for ABC." },
    ],
  }),
  component: BrandPage,
});

const palette = [
  { n: "Midnight", v: "#0A0A1A", role: "Background (dark)", token: "--background" },
  { n: "Indigo Deep", v: "#141432", role: "Surface", token: "--surface" },
  { n: "Indigo Royal", v: "#1E1E5A", role: "Surface elevated", token: "--surface-elevated" },
  { n: "Electric Indigo", v: "#4F46E5", role: "Primary action", token: "--primary" },
  { n: "Glow Violet", v: "#8B7FF5", role: "Primary glow", token: "--primary-glow" },
  { n: "Cloud", v: "#FAFBFC", role: "Background (light)", token: "--background" },
];

function BrandPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Brand Guidelines · v1.0</span>
        <h1 className="mt-4 font-display text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
          The <span className="text-gradient">ABC</span> Brand System.
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
          A living guide for how ABC looks, sounds, and moves. Use it to keep every surface — product, marketing, social, support — unmistakably us.
        </p>
      </div>

      {/* Brand essence */}
      <Section n="01" title="Brand essence">
        <Grid>
          <Card label="Mission">Make every American professional unstoppable through always-on AI career intelligence.</Card>
          <Card label="Vision">A world where no one's career is limited by who they happen to know.</Card>
          <Card label="Promise">Clarity in every move. Confidence in every conversation.</Card>
          <Card label="Personality">Sharp · Optimistic · Direct · Quietly futuristic · Human, never corporate.</Card>
        </Grid>
      </Section>

      {/* Logo */}
      <Section n="02" title="Logo">
        <div className="bento-card p-10 flex flex-col items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--gradient-primary)] shadow-glow">
              <Sparkles className="h-8 w-8 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="font-display text-5xl font-bold tracking-tight">ABC</span>
          </div>
          <p className="text-sm text-muted-foreground text-center max-w-xl">
            The mark pairs a glowing gradient sigil — representing the spark of insight — with the ABC wordmark in Space Grotesk Bold. Always preserve clear space equal to the height of the sigil. Never recolor the gradient or stretch the mark.
          </p>
        </div>
      </Section>

      {/* Color */}
      <Section n="03" title="Color palette">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {palette.map((c) => (
            <div key={c.n} className="bento-card overflow-hidden">
              <div className="h-24" style={{ background: c.v }} />
              <div className="p-4">
                <p className="font-display font-semibold">{c.n}</p>
                <p className="text-xs font-mono text-muted-foreground mt-1">{c.v}</p>
                <p className="text-xs text-muted-foreground mt-2">{c.role}</p>
                <p className="text-[10px] font-mono text-primary mt-1">{c.token}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Electric Indigo is reserved for primary calls-to-action and highlights. Use the gradient (Indigo → Glow Violet) sparingly for hero moments.
        </p>
      </Section>

      {/* Typography */}
      <Section n="04" title="Typography">
        <div className="grid md:grid-cols-2 gap-5">
          <div className="bento-card p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Display</p>
            <p className="font-display text-6xl font-bold tracking-tight">Aa</p>
            <p className="mt-4 font-display text-2xl">Space Grotesk</p>
            <p className="text-sm text-muted-foreground mt-2">Headings, numbers, and any moment that should feel decisive. Weights 500–700, tight tracking.</p>
          </div>
          <div className="bento-card p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Body</p>
            <p className="text-6xl font-medium">Aa</p>
            <p className="mt-4 text-2xl font-medium">DM Sans</p>
            <p className="text-sm text-muted-foreground mt-2">Body copy, UI labels, micro-text. Generous line-height (1.5+), regular & medium weights.</p>
          </div>
        </div>
      </Section>

      {/* Voice */}
      <Section n="05" title="Voice & tone">
        <Grid>
          <Card label="We say">"Land your next role." · "Your move."  · "Backed by data, not vibes."</Card>
          <Card label="We don't say">"Empower" · "Synergy" · "Disrupt" · "Game-changing" · "Solutions"</Card>
          <Card label="Cadence">Short sentences. Active verbs. One idea per line. Confidence without arrogance.</Card>
          <Card label="Coach, not cheerleader">Tell users the truth. Show them the next step. Skip the fluff.</Card>
        </Grid>
      </Section>

      {/* Motion */}
      <Section n="06" title="Motion">
        <div className="bento-card p-8">
          <p className="text-sm text-muted-foreground max-w-2xl">
            Motion in ABC is <span className="text-foreground font-semibold">calm but intentional</span>. We use easing
            <span className="font-mono text-xs bg-surface border border-border px-1.5 py-0.5 rounded mx-1">cubic-bezier(0.16, 1, 0.3, 1)</span>
            for almost everything — it feels exhaled. Durations: 200ms (micro), 400ms (cards), 600–700ms (page entry). Hover states lift 2–4px and reveal a subtle indigo border. Never bounce.
          </p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["Fade up", "Scale in", "Glow pulse", "Float"].map((m) => (
              <div key={m} className="rounded-xl border border-border bg-surface p-4 text-center">
                <div className="h-8 w-8 mx-auto rounded-full bg-[var(--gradient-primary)] mb-2" style={{ animation: "var(--animate-float)" }} />
                <p className="text-xs font-medium">{m}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Layout */}
      <Section n="07" title="Layout principles">
        <Grid>
          <Card label="Bento-first">Surface key features in mixed-size cards. Hierarchy through size, not borders.</Card>
          <Card label="Generous whitespace">Sections breathe. py-24 minimum between major bands.</Card>
          <Card label="One hero per page">Every page earns one big moment. Everything else supports it.</Card>
          <Card label="Dark by default">ABC was designed for dark mode first. Light mode is a first-class peer, never an afterthought.</Card>
        </Grid>
      </Section>

      <p className="mt-20 text-xs text-muted-foreground text-center">
        Brand Guidelines v1.0 · Last updated 2026 · Made with ABC
      </p>
    </div>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-20">
      <div className="flex items-baseline gap-4 mb-6">
        <span className="font-display text-sm font-mono text-primary">{n}</span>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid sm:grid-cols-2 gap-5">{children}</div>;
}

function Card({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bento-card bento-card-hover p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">{label}</p>
      <p className="text-foreground leading-relaxed">{children}</p>
    </div>
  );
}
