import { Database, Gauge, MessageSquare, Network, ShieldCheck, Wrench } from "lucide-react";

const features = [
  { icon: Network, title: "Composable agent graph", desc: "Add, swap or branch agents without rewriting the orchestrator." },
  { icon: Wrench, title: "Typed tool layer", desc: "Each agent calls strongly-typed tools — lookups, writes, approvals." },
  { icon: Database, title: "MongoDB-ready storage", desc: "Boilerplate Mongo connection out of the box; JSON for the POC." },
  { icon: MessageSquare, title: "Natural language UX", desc: "Employees just chat. The system handles the rest." },
  { icon: ShieldCheck, title: "Policy-aware validation", desc: "Balances, overlaps and approval chains enforced before any write." },
  { icon: Gauge, title: "Observable by default", desc: "Every step in the graph is logged, traceable and resumable." },
];

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-16 max-w-2xl">
        <div className="font-mono text-xs uppercase tracking-widest text-accent">// platform</div>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Built for HR teams who think in workflows.
        </h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="group glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-accent/50">
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 ring-1 ring-border transition-colors group-hover:from-primary/40 group-hover:to-accent/40">
              <f.icon className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
