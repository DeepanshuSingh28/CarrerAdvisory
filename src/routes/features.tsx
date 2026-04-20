import { createFileRoute } from "@tanstack/react-router";
import { Brain, Compass, MessageSquare, FileText, Zap, TrendingUp, Shield, Users } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — ABC Career AI" },
      { name: "description", content: "Everything ABC does to accelerate your career — from AI career mapping to negotiation copilots." },
      { property: "og:title", content: "Features — ABC Career AI" },
      { property: "og:description", content: "Everything ABC does to accelerate your career." },
    ],
  }),
  component: FeaturesPage,
});

const features = [
  { i: Brain, t: "AI Career Map", d: "Reverse-engineer your strengths into a living, multi-path career graph." },
  { i: Compass, t: "Live Market Intel", d: "Real-time US job and salary data from 2M+ postings refreshed hourly." },
  { i: FileText, t: "Resume Rewrite", d: "Tailored, ATS-optimized resumes generated for every role in seconds." },
  { i: MessageSquare, t: "Interview Coach", d: "Voice-mode mock interviews calibrated to FAANG and top US startups." },
  { i: Zap, t: "Application Autopilot", d: "ABC drafts cover letters and applies to vetted matches on your behalf." },
  { i: TrendingUp, t: "Negotiation Copilot", d: "Benchmark offers and get scripted email replies that close +$24k on average." },
  { i: Shield, t: "Privacy First", d: "Your data is encrypted end-to-end. ABC never trains on your career." },
  { i: Users, t: "Human Mentor Match", d: "When AI isn't enough, ABC pairs you with a vetted US-based mentor." },
];

function FeaturesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Features</span>
        <h1 className="mt-4 font-display text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
          Built for every step of your <span className="text-gradient">career journey.</span>
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          From the first résumé tweak to the final offer letter — ABC has a tool for every move.
        </p>
      </div>

      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map(({ i: Icon, t, d }, idx) => (
          <div
            key={t}
            className="bento-card bento-card-hover p-6"
            style={{ animation: "var(--animate-fade-up)", animationDelay: `${idx * 0.05}s` }}
          >
            <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-[var(--gradient-primary)] shadow-glow mb-4">
              <Icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-semibold">{t}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
