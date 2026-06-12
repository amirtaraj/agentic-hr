import { Brain, UserCheck, ShieldCheck, CalendarDays, GitBranch, BellRing } from "lucide-react";

const agents = [
  { name: "Intent Agent", icon: Brain, desc: "Parses natural language and classifies request type.", color: "from-violet-400 to-fuchsia-400" },
  { name: "Context Agent", icon: UserCheck, desc: "Loads employee record, manager chain and policies.", color: "from-sky-400 to-cyan-400" },
  { name: "Validation Agent", icon: ShieldCheck, desc: "Checks balances, overlaps and business rules.", color: "from-emerald-400 to-teal-400" },
  { name: "Leave / OD Agent", icon: CalendarDays, desc: "Creates the request payload and persists it.", color: "from-amber-400 to-orange-400" },
  { name: "Approval Agent", icon: GitBranch, desc: "Routes to the right approver, updates status.", color: "from-rose-400 to-pink-400" },
  { name: "Notification Agent", icon: BellRing, desc: "Produces a friendly final response for the user.", color: "from-indigo-400 to-violet-400" },
];

export function AgentPipeline() {
  return (
    <section id="agents" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-16 max-w-2xl">
        <div className="font-mono text-xs uppercase tracking-widest text-accent">// agent network</div>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          A graph of agents, not a monolith.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Each agent owns one responsibility. LangGraph passes shared state through the
          pipeline, so reasoning is composable, observable, and easy to extend.
        </p>
      </div>

      <div className="relative">
        {/* connecting line */}
        <svg className="pointer-events-none absolute inset-x-0 top-12 hidden h-px w-full md:block" aria-hidden>
          <line x1="5%" y1="0" x2="95%" y2="0" stroke="url(#gline)" strokeWidth="2" strokeDasharray="6 6" className="animate-flow" />
          <defs>
            <linearGradient id="gline" x1="0" x2="1">
              <stop offset="0" stopColor="oklch(0.72 0.22 295)" />
              <stop offset="1" stopColor="oklch(0.82 0.16 200)" />
            </linearGradient>
          </defs>
        </svg>

        <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-6">
          {agents.map((a, i) => (
            <div key={a.name} className="group relative">
              <div className="glass relative rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]">
                <div className="mb-3 flex items-center justify-between">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${a.color} text-background`}>
                    <a.icon className="h-5 w-5" strokeWidth={2.5} />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="font-display text-sm font-semibold">{a.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
