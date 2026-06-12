import { useEffect, useRef, useState } from "react";
import { Bot, Send, User, CheckCircle2 } from "lucide-react";

type Msg = {
  role: "user" | "agent";
  agent?: string;
  text: string;
  status?: "thinking" | "done";
};

const script: Msg[] = [
  { role: "user", text: "Apply 2 casual leaves for me starting tomorrow." },
  { role: "agent", agent: "Intent Agent", text: "Detected intent: apply_leave · type=casual · days=2" },
  { role: "agent", agent: "Context Agent", text: "Loaded employee E1042 · manager: Priya Raman" },
  { role: "agent", agent: "Validation Agent", text: "Balance OK (8 remaining). No overlapping requests." },
  { role: "agent", agent: "Leave Agent", text: "Created request LV-2034 · 12 Jun → 13 Jun" },
  { role: "agent", agent: "Approval Agent", text: "Routed to Priya · status: pending approval" },
  { role: "agent", agent: "Notification Agent", text: "All set ✓ — your 2-day casual leave is submitted and awaiting Priya's approval. I'll ping you on update." },
];

export function ChatPreview() {
  const [visible, setVisible] = useState<Msg[]>([script[0]]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visible.length >= script.length) {
      const t = setTimeout(() => setVisible([script[0]]), 4500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisible((v) => [...v, script[v.length]]), 1100);
    return () => clearTimeout(t);
  }, [visible]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [visible]);

  return (
    <section id="chat" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-accent">// live workflow</div>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            One message.<br />Six agents in motion.
          </h2>
          <p className="mt-4 max-w-lg text-muted-foreground">
            Watch a natural-language request travel through the agent graph. Every step
            is transparent — you see which agent acted, what it decided, and why.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {[
              "Natural language in, structured action out",
              "Per-agent reasoning trace for auditability",
              "Tool-calling for balance lookup & writes",
              "Stateful, resumable workflows via LangGraph",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-agent" />
                <span className="text-muted-foreground">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-3xl p-1 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-agent/70" />
              </div>
              <span className="ml-3 font-mono text-xs text-muted-foreground">agentic-hr · /chat</span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">langgraph</span>
          </div>

          <div className="h-[440px] space-y-3 overflow-y-auto p-5">
            {visible.map((m, i) => (
              <MessageBubble key={i} msg={m} />
            ))}
            <div ref={endRef} />
          </div>

          <div className="flex items-center gap-2 border-t border-border p-3">
            <div className="flex-1 rounded-full bg-input/60 px-4 py-2.5 text-sm text-muted-foreground">
              Ask anything about leave, OD, or approvals…
            </div>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MessageBubble({ msg }: { msg: Msg }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end gap-2">
        <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-primary to-accent px-4 py-2.5 text-sm text-primary-foreground">
          {msg.text}
        </div>
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary">
          <User className="h-4 w-4" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex gap-2">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-agent to-accent text-background">
        <Bot className="h-4 w-4" />
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-card/70 px-4 py-2.5">
        <div className="mb-1 flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-accent">{msg.agent}</span>
          <span className="h-1 w-1 rounded-full bg-agent" />
        </div>
        <div className="text-sm text-foreground">{msg.text}</div>
      </div>
    </div>
  );
}
