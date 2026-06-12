const items = [
  { label: "Frontend", value: "React + TanStack" },
  { label: "Backend", value: "FastAPI · Python" },
  { label: "Agents", value: "LangGraph" },
  { label: "LLM", value: "OpenAI GPT-4o" },
  { label: "Database", value: "MongoDB" },
  { label: "Deploy", value: "Docker · Edge" },
];

export function StackStrip() {
  return (
    <section id="stack" className="mx-auto max-w-7xl px-6 pb-24">
      <div className="glass rounded-3xl p-8 md:p-12">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-center">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-accent">// stack</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
              Modern, simple, <span className="text-gradient">maintainable</span>.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              A pragmatic stack chosen for clarity. Swap any piece — the agent graph stays the same.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {items.map((it) => (
              <div key={it.label} className="rounded-xl border border-border bg-card/50 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{it.label}</div>
                <div className="mt-1 font-display text-sm font-semibold">{it.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
