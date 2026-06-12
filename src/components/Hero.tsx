import { ArrowRight, Bot, Workflow } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-[600px] bg-[image:var(--gradient-hero)]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-agent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-agent" />
            </span>
            Six agents online · LangGraph orchestrated
          </div>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            HR that <span className="text-gradient">thinks</span>,<br />
            agents that <span className="text-gradient">act</span>.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
            A collaborative network of specialized AI agents handles every leave and
            on-duty request end-to-end — detecting intent, validating balances, routing
            approvals, and closing the loop in seconds.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#chat"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-105"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#agents"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-card"
            >
              <Workflow className="h-4 w-4" />
              See the workflow
            </a>
          </div>
        </div>

        {/* Floating agent orbs */}
        <div className="relative mx-auto mt-20 grid max-w-4xl grid-cols-3 gap-6 md:grid-cols-6">
          {["Intent", "Context", "Validation", "Leave/OD", "Approval", "Notify"].map((name, i) => (
            <div
              key={name}
              className="glass animate-float rounded-2xl p-4 text-center"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 ring-1 ring-border">
                <Bot className="h-5 w-5 text-accent" />
              </div>
              <div className="text-xs font-medium text-foreground">{name}</div>
              <div className="font-mono text-[10px] text-muted-foreground">agent.v1</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
