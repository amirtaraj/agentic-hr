import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight">
            Agentic<span className="text-gradient">HR</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#agents" className="transition-colors hover:text-foreground">Agents</a>
          <a href="#chat" className="transition-colors hover:text-foreground">Workflow</a>
          <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="#stack" className="transition-colors hover:text-foreground">Stack</a>
        </nav>
        <a
          href="#chat"
          className="rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
        >
          Try the demo
        </a>
      </div>
    </header>
  );
}
