import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Bot, User } from "lucide-react";

export const Route = createFileRoute("/start")({
  head: () => ({
    meta: [
      { title: "Start Your Career Map — ABC" },
      { name: "description", content: "Tell ABC about yourself and get your personalized AI career map." },
    ],
  }),
  component: StartPage,
});

type Msg = { role: "bot" | "user"; text: string };

function StartPage() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm ABC, your AI career coach. Tell me a bit about yourself — your role, skills, and where you'd like to go next." },
  ]);
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setSending(true);
    setTimeout(() => {
      navigate({ to: "/under-development" });
    }, 900);
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-mesh">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 py-10 md:py-16">
        <div
          className="text-center mb-8"
          style={{ animation: "var(--animate-fade-up)" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground mb-4 shimmer-border">
            <Sparkles className="h-3 w-3 text-primary" />
            Career Map Onboarding
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Let's <span className="text-gradient">decode your career.</span>
          </h1>
        </div>

        <div
          className="bento-card shadow-elevated overflow-hidden flex flex-col h-[60vh] min-h-[420px]"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.15s" }}
        >
          {/* header */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-border bg-surface/60">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
            <span className="ml-3 text-xs text-muted-foreground font-mono">abc.ai/coach</span>
            <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              ABC online
            </span>
          </div>

          {/* messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                style={{ animation: "var(--animate-fade-up)" }}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border ${
                    m.role === "bot" ? "bg-[var(--gradient-primary)] text-primary-foreground" : "bg-surface"
                  }`}
                >
                  {m.role === "bot" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed border ${
                    m.role === "bot"
                      ? "bg-surface border-border"
                      : "bg-foreground text-background border-transparent"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--gradient-primary)] text-primary-foreground border border-border">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-2xl px-4 py-3 bg-surface border border-border">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* input */}
          <form onSubmit={handleSend} className="border-t border-border p-3 bg-surface/60">
            <div className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 focus-within:ring-2 focus-within:ring-primary/40 transition">
              <input
                autoFocus
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. I'm a frontend dev with 4 yrs React, want to move into AI PM..."
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                disabled={sending}
              />
              <button
                type="submit"
                disabled={!input.trim() || sending}
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-foreground text-background disabled:opacity-40 hover:scale-105 transition-transform"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              Press Enter to send · ABC will build your map next
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
