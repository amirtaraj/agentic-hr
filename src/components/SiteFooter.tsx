export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-agent animate-pulse-glow" />
          <span className="font-mono text-xs">agentic-hr · v0.1.0</span>
        </div>
        <div className="font-mono text-xs">
          Built with React · FastAPI · LangGraph · MongoDB
        </div>
      </div>
    </footer>
  );
}
